import { useState } from "react"
import { 
  FaBookOpen, 
  FaUsers, 
  FaSave, 
  FaUserGraduate,
  FaIdCard,
  FaChartLine,
  FaStar,
  FaExclamationTriangle,
  FaClipboardList
} from "react-icons/fa"

function Assignment() {
  const [className, setClassName] = useState("")
  const [students, setStudents] = useState([])
  const [marks, setMarks] = useState({})
  const [subjects, setSubjects] = useState(0)
  const [loading, setLoading] = useState(false)

  // Load students
  const loadStudents = async () => {
    if (!className) {
      alert("Please enter a class name")
      return
    }

    setLoading(true)
    try {
      // load students
      const res = await fetch(`http://127.0.0.1:5000/assignment/students/${className}`)
      const data = await res.json()
      setStudents(data)

      // load already saved assignment marks
      const res2 = await fetch(`http://127.0.0.1:5000/assignment/history/${className}`)
      const oldMarks = await res2.json()

      const marksMap = {}
      oldMarks.forEach((m) => {
        marksMap[m.register_no] = {
          assignment1: m.assignment1,
          assignment2: m.assignment2
        }
      })

      setMarks(marksMap)
    } catch (error) {
      console.error("Error loading students:", error)
      alert("Error loading students")
    } finally {
      setLoading(false)
    }
  }

  // update marks
  const updateMarks = (reg, field, value) => {
    setMarks({
      ...marks,
      [reg]: {
        ...marks[reg],
        [field]: value
      }
    })
  }

  // save assignment marks
  const saveMarks = async () => {
    if (students.length === 0) {
      alert("No students to save")
      return
    }

    setLoading(true)
    try {
      for (let s of students) {
        const m = marks[s.register_no] || {}
        const assignment1 = m.assignment1 || 0
        const assignment2 = m.assignment2 || 0

        await fetch("http://127.0.0.1:5000/save-assignment", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            student_name: s.name,
            register_no: s.register_no,
            dept: s.dept,
            year: s.year,
            assignment1: assignment1,
            assignment2: assignment2,
            subjects: subjects
          })
        })
      }
      alert("✅ Assignment Marks Saved Successfully!")
    } catch (error) {
      console.error("Error saving marks:", error)
      alert("Error saving marks")
    } finally {
      setLoading(false)
    }
  }

  const getAverageColor = (avg) => {
    if (avg === "-") return "text-gray-500"
    const numAvg = parseFloat(avg)
    if (numAvg >= 75) return "text-emerald-600 bg-emerald-100"
    if (numAvg >= 50) return "text-amber-600 bg-amber-100"
    return "text-rose-600 bg-rose-100"
  }

  const getAverageIcon = (avg) => {
    if (avg === "-") return null
    const numAvg = parseFloat(avg)
    if (numAvg >= 75) return <FaStar className="mr-1" />
    if (numAvg >= 50) return <FaChartLine className="mr-1" />
    return <FaExclamationTriangle className="mr-1" />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100 p-8 font-['Inter', 'system-ui', 'sans-serif']">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-black text-sky-900 tracking-tight">
          Assignment Manager
        </h1>
        <p className="text-sky-700 text-base mt-2 font-semibold">Track and manage student assignment marks efficiently</p>
      </div>

      {/* Controls Section */}
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-white/60 p-6 mb-6">
        <div className="flex flex-wrap items-center gap-4">
          
          {/* Class Input */}
          <div className="relative flex-1 min-w-[220px]">
            <FaUsers className="absolute left-4 top-1/2 transform -translate-y-1/2 text-sky-400 text-lg" />
            <input
              placeholder="Enter Class (e.g., II CSE)"
              className="w-full pl-12 pr-4 py-4 bg-sky-50/80 border-2 border-sky-200 rounded-xl text-sky-900 placeholder-sky-400 text-base font-bold focus:outline-none focus:border-sky-500 focus:bg-white transition-all"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
            />
          </div>

          {/* Subjects Input */}
          <div className="relative w-44">
            <FaBookOpen className="absolute left-4 top-1/2 transform -translate-y-1/2 text-sky-400 text-lg" />
            <input
              type="number"
              placeholder="No of Subjects"
              className="w-full pl-12 pr-4 py-4 bg-sky-50/80 border-2 border-sky-200 rounded-xl text-sky-900 placeholder-sky-400 text-base font-bold text-left focus:outline-none focus:border-sky-500 focus:bg-white transition-all"
              value={subjects}
              onChange={(e) => setSubjects(parseInt(e.target.value) || 0)}
            />
          </div>

          {/* Load Students Button */}
          <button
            onClick={loadStudents}
            disabled={loading}
            className="bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white px-8 py-4 rounded-xl text-base font-bold transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed min-w-[150px]"
          >
            {loading ? "Loading..." : "Load Students"}
          </button>

        </div>

        {/* Info Label */}
        {subjects > 0 && (
          <div className="mt-5 text-sm text-sky-800 bg-gradient-to-r from-sky-100 to-blue-100 p-4 rounded-xl border-2 border-sky-300 font-bold shadow-inner">
            <span>📊 Maximum marks per assignment: 50 | Total maximum: {subjects * 50} | Passing: 35%</span>
          </div>
        )}
      </div>

      {/* Students Table */}
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-white/60 p-6">
        
        {/* Table Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-xl text-white shadow-md">
              <FaClipboardList size={18} />
            </div>
            <h2 className="text-xl font-black text-sky-900">Assignment Marks</h2>
          </div>
          {students.length > 0 && (
            <span className="text-sm font-bold text-sky-700 bg-sky-100/80 px-4 py-2 rounded-full border border-sky-300">
              👥 {students.length} Students
            </span>
          )}
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-sky-200 to-blue-200 border-b-2 border-sky-400">
                <th className="text-left py-4 px-4 text-sm font-black text-sky-800">S.No</th>
                <th className="text-left py-4 px-4 text-sm font-black text-sky-800">Name</th>
                <th className="text-left py-4 px-4 text-sm font-black text-sky-800">Register No</th>
                <th className="text-center py-4 px-4 text-sm font-black text-sky-800">Assignment 1</th>
                <th className="text-center py-4 px-4 text-sm font-black text-sky-800">Assignment 2</th>
                <th className="text-center py-4 px-4 text-sm font-black text-sky-800">Average</th>
              </tr>
            </thead>
            <tbody>
              {students.length > 0 ? (
                students.map((s, i) => {
                  const m = marks[s.register_no] || {}
                  const a1 = m.assignment1 || ""
                  const a2 = m.assignment2 || ""
                  const maxMarks = subjects * 50
                  
                  let avg = "-"
                  if (a1 && a2 && maxMarks > 0) {
                    avg = (((Number(a1) + Number(a2)) / 2) / maxMarks * 100).toFixed(1)
                  }

                  return (
                    <tr key={i} className="border-b border-sky-200 hover:bg-sky-100/50 transition-colors">
                      <td className="py-4 px-4 text-sky-700 font-bold text-sm">{i + 1}</td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <FaUserGraduate className="text-sky-500 text-sm" />
                          <span className="text-sky-900 font-bold text-sm">{s.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <FaIdCard className="text-sky-500 text-sm" />
                          <span className="text-sky-800 font-mono font-bold text-sm">{s.register_no}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <input
                          type="number"
                          value={a1}
                          placeholder="0"
                          className="w-16 p-2.5 bg-white border-2 border-sky-300 rounded-lg text-sky-900 text-center text-sm font-bold focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200 transition-all"
                          onChange={(e) => updateMarks(s.register_no, "assignment1", e.target.value)}
                        />
                      </td>
                      <td className="py-4 px-4 text-center">
                        <input
                          type="number"
                          value={a2}
                          placeholder="0"
                          className="w-16 p-2.5 bg-white border-2 border-sky-300 rounded-lg text-sky-900 text-center text-sm font-bold focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200 transition-all"
                          onChange={(e) => updateMarks(s.register_no, "assignment2", e.target.value)}
                        />
                      </td>
                      <td className="py-4 px-4 text-center">
                        {avg !== "-" ? (
                          <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-bold ${getAverageColor(avg)}`}>
                            {getAverageIcon(avg)}
                            {avg}%
                          </span>
                        ) : (
                          <span className="text-sky-400 font-bold text-sm">-</span>
                        )}
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-16">
                    <div className="flex flex-col items-center gap-3">
                      <FaClipboardList className="text-5xl text-sky-300" />
                      <div className="text-sky-600 font-bold text-lg">
                        {loading ? "Loading students..." : "No students to display"}
                      </div>
                      {!loading && (
                        <p className="text-sm font-semibold text-sky-400">
                          Enter class and click "Load Students"
                        </p>
                      )}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Legend */}
        {students.length > 0 && (
          <div className="mt-6 pt-4 border-t-2 border-sky-300">
            <div className="flex flex-wrap gap-6 text-sm font-bold">
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                <span className="text-emerald-700">≥75% (Excellent)</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                <span className="text-amber-700">50-74% (Average)</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                <span className="text-rose-700">&lt;50% (Needs Work)</span>
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Save Button */}
      <div className="mt-6 flex justify-end">
        <button
          onClick={saveMarks}
          disabled={loading || students.length === 0}
          className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white px-12 py-4 rounded-xl text-base font-bold transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          <FaSave className="text-lg" />
          <span>{loading ? "Saving..." : "Save Assignment Marks"}</span>
        </button>
      </div>

    </div>
  )
}

export default Assignment