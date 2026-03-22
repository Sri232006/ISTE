import { useState } from "react"
import { 
  FaBrain, 
  FaUsers, 
  FaExclamationTriangle,
  FaUserGraduate,
  FaIdCard,
  FaChartLine,
  FaBookOpen,
  FaClipboardList,
  FaShieldAlt,
  FaInfoCircle
} from "react-icons/fa"

function AIRisk() {
  const [className, setClassName] = useState("")
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(false)

  const loadRisk = async () => {
    if (!className) {
      alert("Please enter a class name")
      return
    }

    setLoading(true)
    try {
      const res = await fetch(`http://127.0.0.1:5000/risk/${className}`)
      const data = await res.json()
      setStudents(data)
    } catch (error) {
      console.error("Error loading risk data:", error)
      alert("Error loading risk data")
    } finally {
      setLoading(false)
    }
  }

  const getRiskBadge = (risk) => {
    switch(risk) {
      case "Low":
        return {
          bg: "bg-emerald-100",
          text: "text-emerald-700",
          border: "border-emerald-300",
          icon: <FaShieldAlt className="mr-1" />
        }
      case "Medium":
        return {
          bg: "bg-amber-100",
          text: "text-amber-700",
          border: "border-amber-300",
          icon: <FaChartLine className="mr-1" />
        }
      case "High":
        return {
          bg: "bg-rose-100",
          text: "text-rose-700",
          border: "border-rose-300",
          icon: <FaExclamationTriangle className="mr-1" />
        }
      default:
        return {
          bg: "bg-gray-100",
          text: "text-gray-700",
          border: "border-gray-300",
          icon: null
        }
    }
  }

  const getScoreColor = (score) => {
    if (score >= 75) return "text-emerald-600 font-bold"
    if (score >= 50) return "text-amber-600 font-bold"
    return "text-rose-600 font-bold"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100 p-8 font-['Inter', 'system-ui', 'sans-serif']">

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl text-white shadow-lg">
            <FaBrain size={28} />
          </div>
          <div>
            <h1 className="text-4xl font-black text-sky-900 tracking-tight">
              AI Risk Prediction
            </h1>
            <p className="text-sky-600 text-base mt-2 font-semibold">AI-powered risk analysis for student performance</p>
          </div>
        </div>
      </div>

      {/* Controls Section */}
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-sky-200 p-6 mb-6">
        <div className="flex flex-wrap items-center gap-4">
          
          {/* Class Input */}
          <div className="relative flex-1 min-w-[300px]">
            <FaUsers className="absolute left-4 top-1/2 transform -translate-y-1/2 text-sky-400 text-lg" />
            <input
              placeholder="Enter Class (e.g., II CSE)"
              className="w-full pl-12 pr-4 py-4 bg-sky-50/80 border-2 border-sky-200 rounded-xl text-sky-900 placeholder-sky-400 text-base font-bold focus:outline-none focus:border-sky-500 focus:bg-white transition-all"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
            />
          </div>

          {/* Analyze Button */}
          <button
            onClick={loadRisk}
            disabled={loading}
            className="bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white px-10 py-4 rounded-xl text-base font-bold transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed min-w-[160px] flex items-center justify-center gap-2"
          >
            <FaBrain className="text-lg" />
            <span>{loading ? "Analyzing..." : "Analyze Risk"}</span>
          </button>

        </div>

        {/* Info Label */}
        {students.length > 0 && (
          <div className="mt-5 text-sm text-sky-800 bg-gradient-to-r from-sky-100 to-blue-100 p-4 rounded-xl border-2 border-sky-300 font-bold shadow-inner flex items-center gap-2">
            <FaInfoCircle className="text-sky-600 text-lg" />
            <span>AI analysis complete • {students.length} students analyzed • Risk levels: Low, Medium, High</span>
          </div>
        )}
      </div>

      {/* Students Table */}
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-sky-200 p-6">
        
        {/* Table Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-sky-400 to-blue-500 rounded-xl text-white shadow-md">
              <FaBrain size={18} />
            </div>
            <h2 className="text-xl font-black text-sky-900">Risk Analysis Results</h2>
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
                <th className="text-center py-4 px-4 text-sm font-black text-sky-800">Attendance %</th>
                <th className="text-center py-4 px-4 text-sm font-black text-sky-800">Internal</th>
                <th className="text-center py-4 px-4 text-sm font-black text-sky-800">Assignment</th>
                <th className="text-center py-4 px-4 text-sm font-black text-sky-800">Risk Level</th>
                <th className="text-left py-4 px-4 text-sm font-black text-sky-800">Explanation</th>
              </tr>
            </thead>
            <tbody>
              {students.length > 0 ? (
                students.map((s, i) => {
                  const riskStyle = getRiskBadge(s.risk)
                  
                  return (
                    <tr key={i} className="border-b border-sky-200 hover:bg-sky-50/50 transition-colors">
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
                        <span className={`${getScoreColor(s.attendance)} text-sm`}>{s.attendance}%</span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className={`${getScoreColor(s.internal)} text-sm`}>{s.internal}</span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className={`${getScoreColor(s.assignment)} text-sm`}>{s.assignment}</span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-bold border ${riskStyle.bg} ${riskStyle.text} ${riskStyle.border}`}>
                          {riskStyle.icon}
                          {s.risk}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-left">
                        <div className="flex items-start gap-2">
                          <FaInfoCircle className={`text-sm mt-0.5 ${
                            s.risk === "High" ? "text-rose-500" : 
                            s.risk === "Medium" ? "text-amber-500" : 
                            "text-emerald-500"
                          }`} />
                          <span className="text-sky-700 font-medium text-sm">{s.reason}</span>
                        </div>
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan="8" className="text-center py-16">
                    <div className="flex flex-col items-center gap-3">
                      <FaBrain className="text-5xl text-sky-300" />
                      <div className="text-sky-600 font-bold text-lg">
                        {loading ? "Analyzing risk data..." : "No risk data to display"}
                      </div>
                      {!loading && (
                        <p className="text-sm font-semibold text-sky-400">
                          Enter a class and click "Analyze Risk"
                        </p>
                      )}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Risk Legend */}
        {students.length > 0 && (
          <div className="mt-6 pt-4 border-t-2 border-sky-300">
            <div className="flex flex-wrap gap-6 text-sm font-bold">
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                <span className="text-emerald-700">Low Risk</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                <span className="text-amber-700">Medium Risk</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                <span className="text-rose-700">High Risk</span>
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Summary Stats */}
      {students.length > 0 && (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-emerald-100/80 backdrop-blur-sm rounded-xl p-4 border-2 border-emerald-300 shadow-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FaShieldAlt className="text-emerald-600 text-xl" />
                <span className="font-bold text-emerald-800">Low Risk</span>
              </div>
              <span className="text-2xl font-black text-emerald-700">
                {students.filter(s => s.risk === "Low").length}
              </span>
            </div>
          </div>
          
          <div className="bg-amber-100/80 backdrop-blur-sm rounded-xl p-4 border-2 border-amber-300 shadow-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FaChartLine className="text-amber-600 text-xl" />
                <span className="font-bold text-amber-800">Medium Risk</span>
              </div>
              <span className="text-2xl font-black text-amber-700">
                {students.filter(s => s.risk === "Medium").length}
              </span>
            </div>
          </div>
          
          <div className="bg-rose-100/80 backdrop-blur-sm rounded-xl p-4 border-2 border-rose-300 shadow-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FaExclamationTriangle className="text-rose-600 text-xl" />
                <span className="font-bold text-rose-800">High Risk</span>
              </div>
              <span className="text-2xl font-black text-rose-700">
                {students.filter(s => s.risk === "High").length}
              </span>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default AIRisk