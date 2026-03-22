import { useState } from "react"
import { 
  FaCalendarAlt, 
  FaUsers, 
  FaSave, 
  FaCalculator,
  FaUserGraduate,
  FaIdCard,
  FaCheckCircle,
  FaTimesCircle,
  FaInfoCircle,
  FaArrowLeft,
  FaArrowRight
} from "react-icons/fa"

function Attendance() {
  const [className, setClassName] = useState("")
  const [students, setStudents] = useState([])
  const [date, setDate] = useState("")
  const [absent, setAbsent] = useState({})
  const [calendarDays, setCalendarDays] = useState(0)
  const [holidays, setHolidays] = useState(0)
  const [workingDays, setWorkingDays] = useState(0)
  const [percentage, setPercentage] = useState({})
  const [loading, setLoading] = useState(false)

  // Load students
  const loadStudents = async () => {
    if (!className) {
      alert("Please enter a class name")
      return
    }

    setLoading(true)
    try {
      const res = await fetch(`http://127.0.0.1:5000/attendance/students/${encodeURIComponent(className)}`)
      const data = await res.json()
      setStudents(data)
      // Reset states
      setAbsent({})
      setPercentage({})
    } catch (error) {
      console.error("Error loading students:", error)
      alert("Error loading students")
    } finally {
      setLoading(false)
    }
  }

  // Auto load attendance when date changes
  const handleDate = async (value) => {
    setDate(value)

    if (!className) return

    try {
      const res = await fetch("http://127.0.0.1:5000/attendance/history", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          class: className,
          date: value
        })
      })

      const data = await res.json()
      const absentMap = {}

      data.forEach((r) => {
        if (r.status === "Absent") {
          absentMap[r.register_no] = true
        }
      })

      setAbsent(absentMap)
    } catch (error) {
      console.error("Error loading attendance history:", error)
    }
  }

  // Mark absent
  const markAbsent = (regno) => {
    setAbsent({
      ...absent,
      [regno]: !absent[regno]
    })
  }

  // Save attendance
  const saveAttendance = async () => {
    if (!date) {
      alert("Please select a date")
      return
    }

    setLoading(true)
    try {
      for (let s of students) {
        await fetch("http://127.0.0.1:5000/mark-attendance", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            student_name: s.name,
            register_no: s.register_no,
            class: className,
            dept: s.dept,
            year: s.year,
            date: date,
            status: absent[s.register_no] ? "Absent" : "Present"
          })
        })
      }
      alert("✅ Attendance saved successfully!")
    } catch (error) {
      console.error("Error saving attendance:", error)
      alert("Error saving attendance")
    } finally {
      setLoading(false)
    }
  }

  // Calculate percentage automatically
  const calculateAll = async () => {
    if (!className || !date) {
      alert("Please select class and date first")
      return
    }

    setLoading(true)
    let percentMap = {}

    try {
      for (let s of students) {
        const res = await fetch("http://127.0.0.1:5000/attendance/percentage", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            register_no: s.register_no,
            class: className,
            date: date
          })
        })

        const data = await res.json()

        setCalendarDays(data.calendar_days)
        setHolidays(data.holidays)
        setWorkingDays(data.working_days)

        percentMap[s.register_no] = data.percentage
      }

      setPercentage(percentMap)
    } catch (error) {
      console.error("Error calculating percentages:", error)
      alert("Error calculating percentages")
    } finally {
      setLoading(false)
    }
  }

  const getPercentageColor = (percent) => {
    if (percent >= 75) return "text-emerald-600 bg-emerald-100"
    if (percent >= 50) return "text-amber-600 bg-amber-100"
    return "text-rose-600 bg-rose-100"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100 p-8 font-['Inter', 'system-ui', 'sans-serif']">

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-5xl font-black bg-gradient-to-r from-sky-800 via-blue-800 to-indigo-800 bg-clip-text text-transparent tracking-tight">
          Attendance Management
        </h1>
        <p className="text-sky-700/70 text-lg font-light mt-2">Track and manage student attendance efficiently</p>
      </div>

      {/* Controls Section */}
      <div className="bg-white/30 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50 mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          
          {/* Class Input */}
          <div className="relative">
            <FaUsers className="absolute left-4 top-1/2 transform -translate-y-1/2 text-sky-400" />
            <input
              placeholder="Enter Class (e.g., II CSE)"
              className="w-full p-4 pl-12 bg-white/50 backdrop-blur-sm border-2 border-white/50 rounded-xl text-sky-900 placeholder-sky-400 focus:outline-none focus:border-sky-400 transition-all"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
            />
          </div>

          {/* Date Input */}
          <div className="relative">
            <FaCalendarAlt className="absolute left-4 top-1/2 transform -translate-y-1/2 text-sky-400" />
            <input
              type="date"
              className="w-full p-4 pl-12 bg-white/50 backdrop-blur-sm border-2 border-white/50 rounded-xl text-sky-900 focus:outline-none focus:border-sky-400 transition-all"
              value={date}
              onChange={(e) => handleDate(e.target.value)}
            />
          </div>

          {/* Load Students Button */}
          <button
            onClick={loadStudents}
            disabled={loading}
            className="bg-gradient-to-r from-sky-500 to-blue-500 hover:from-sky-600 hover:to-blue-600 text-white py-4 rounded-xl font-bold transition-all duration-300 transform hover:scale-[1.02] shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="flex items-center justify-center space-x-2">
              <FaUsers />
              <span>{loading ? "Loading..." : "Load Students"}</span>
            </span>
          </button>

          {/* Calculate Button */}
          <button
            onClick={calculateAll}
            disabled={loading || students.length === 0}
            className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white py-4 rounded-xl font-bold transition-all duration-300 transform hover:scale-[1.02] shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="flex items-center justify-center space-x-2">
              <FaCalculator />
              <span>Calculate %</span>
            </span>
          </button>

        </div>
      </div>

      {/* Stats Cards */}
      {(calendarDays > 0 || holidays > 0 || workingDays > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          
          {/* Calendar Days */}
          <div className="group bg-white/30 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-br from-sky-400 to-blue-500 rounded-xl text-white shadow-lg">
                <FaCalendarAlt size={24} />
              </div>
              <div>
                <p className="text-sm text-sky-600 font-medium">Calendar Days</p>
                <p className="text-3xl font-black text-sky-900">{calendarDays}</p>
              </div>
            </div>
          </div>

          {/* Holidays */}
          <div className="group bg-white/30 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl text-white shadow-lg">
                <FaTimesCircle size={24} />
              </div>
              <div>
                <p className="text-sm text-sky-600 font-medium">Holidays</p>
                <p className="text-3xl font-black text-amber-600">{holidays}</p>
              </div>
            </div>
          </div>

          {/* Working Days */}
          <div className="group bg-white/30 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-br from-emerald-400 to-green-500 rounded-xl text-white shadow-lg">
                <FaCheckCircle size={24} />
              </div>
              <div>
                <p className="text-sm text-sky-600 font-medium">Working Days</p>
                <p className="text-3xl font-black text-emerald-600">{workingDays}</p>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* Students Table */}
      <div className="bg-white/30 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50 mb-8">
        
        {/* Table Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl text-white shadow-lg">
              <FaUsers size={24} />
            </div>
            <h2 className="text-2xl font-bold text-sky-900">Student Attendance</h2>
          </div>
          
          {students.length > 0 && (
            <div className="bg-sky-100/80 backdrop-blur-sm px-4 py-2 rounded-xl">
              <p className="text-sky-700 font-semibold">
                Total: <span className="text-sky-900">{students.length}</span> students
              </p>
            </div>
          )}
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-sky-400/30 to-blue-400/30 border-b border-white/60">
                <th className="text-left py-4 px-6 text-sm font-bold text-sky-800 uppercase tracking-wider">S.No</th>
                <th className="text-left py-4 px-6 text-sm font-bold text-sky-800 uppercase tracking-wider">Name</th>
                <th className="text-left py-4 px-6 text-sm font-bold text-sky-800 uppercase tracking-wider">Register No</th>
                <th className="text-center py-4 px-6 text-sm font-bold text-sky-800 uppercase tracking-wider">Status</th>
                <th className="text-center py-4 px-6 text-sm font-bold text-sky-800 uppercase tracking-wider">Attendance %</th>
              </tr>
            </thead>
            <tbody>
              {students.length > 0 ? (
                students.map((s, i) => (
                  <tr 
                    key={i} 
                    className="border-b border-white/40 hover:bg-white/40 transition-colors duration-300 group"
                  >
                    <td className="py-4 px-6 text-sky-600 font-medium">
                      {i + 1}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-2">
                        <FaUserGraduate className="text-sky-400 group-hover:text-sky-600 transition-colors" />
                        <span className="text-sky-900 font-medium">{s.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-2">
                        <FaIdCard className="text-sky-400" />
                        <span className="text-sky-800 font-mono">{s.register_no}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={absent[s.register_no] || false}
                          onChange={() => markAbsent(s.register_no)}
                          className="sr-only peer"
                        />
                        <div className={`w-14 h-7 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all ${
                          absent[s.register_no] ? 'bg-rose-500' : 'bg-emerald-500'
                        }`}></div>
                        <span className={`ml-3 text-sm font-medium ${
                          absent[s.register_no] ? 'text-rose-600' : 'text-emerald-600'
                        }`}>
                          {absent[s.register_no] ? 'Absent' : 'Present'}
                        </span>
                      </label>
                    </td>
                    <td className="py-4 px-6 text-center">
                      {percentage[s.register_no] ? (
                        <span className={`px-4 py-2 rounded-full text-sm font-bold ${getPercentageColor(percentage[s.register_no])}`}>
                          {percentage[s.register_no]}%
                        </span>
                      ) : (
                        <span className="text-sky-400">-</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-12">
                    <div className="flex flex-col items-center space-y-3">
                      <FaUsers className="text-5xl text-sky-300" />
                      <p className="text-sky-600 font-medium">
                        {loading ? "Loading students..." : "No students to display"}
                      </p>
                      {!loading && (
                        <p className="text-sm text-sky-500">
                          Enter a class and click "Load Students" to view records
                        </p>
                      )}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        {students.length > 0 && (
          <div className="mt-6 pt-6 border-t border-white/60">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                  <span className="text-sm text-sky-600">Present: {students.length - Object.keys(absent).length}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                  <span className="text-sm text-sky-600">Absent: {Object.keys(absent).length}</span>
                </div>
              </div>
              <div className="bg-white/40 px-4 py-2 rounded-lg">
                <span className="text-sm text-sky-600">Page 1 of 1</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={saveAttendance}
          disabled={loading || students.length === 0 || !date}
          className="bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-[1.02] shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
        >
          <FaSave />
          <span>{loading ? "Saving..." : "Save Attendance"}</span>
        </button>
      </div>

    </div>
  )
}

export default Attendance