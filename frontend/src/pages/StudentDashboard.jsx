import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts"
import {
  FaUserGraduate,
  FaCalendarCheck,
  FaChartLine,
  FaExclamationTriangle,
  FaArrowUp,
  FaArrowDown,
  FaClock,
  FaBookOpen,
  FaTasks,
  FaAward,
  FaHistory,
  FaStar,
  FaMedal,
  FaFire,
  FaGraduationCap,
  FaSignOutAlt
} from "react-icons/fa"

function StudentDashboard() {
  const [data, setData] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem("token")
    const reg = localStorage.getItem("student")
    
    if (!token || !reg) {
      navigate("/login")
      return
    }

    fetch(`http://127.0.0.1:5000/student/dashboard/${reg}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => {
        if (res.status === 401) {
          // Unauthorized - token invalid or expired
          handleLogout()
          return null
        }
        return res.json()
      })
      .then(d => {
        if (d) setData(d)
      })
      .catch(err => {
        console.error("Error loading dashboard:", err)
      })
  }, [navigate])

  const handleLogout = () => {
    // 1️⃣ Remove token and student data from localStorage
    localStorage.removeItem("token")
    localStorage.removeItem("student")
    
    // 2️⃣ Redirect to login page
    navigate("/login")
  }

  if (!data) return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="bg-white/30 backdrop-blur-xl rounded-3xl p-10 shadow-2xl border border-white/40">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-sky-400 border-t-transparent"></div>
          <h2 className="text-2xl font-light text-sky-900">Loading Dashboard...</h2>
        </div>
      </div>
    </div>
  )

  const getRiskColor = (risk) => {
    switch(risk) {
      case "High Risk": return "bg-gradient-to-br from-rose-400 to-red-500 text-white"
      case "Attendance Risk": return "bg-gradient-to-br from-amber-400 to-orange-500 text-white"
      case "Marks Risk": return "bg-gradient-to-br from-yellow-400 to-amber-500 text-white"
      default: return "bg-gradient-to-br from-emerald-400 to-teal-500 text-white"
    }
  }

  const getRiskIcon = (risk) => {
    switch(risk) {
      case "High Risk": return <FaExclamationTriangle size={28} />
      case "Attendance Risk": return <FaClock size={28} />
      case "Marks Risk": return <FaBookOpen size={28} />
      default: return <FaMedal size={28} />
    }
  }

  const getPerformanceBadge = (score) => {
    if (score >= 85) return { text: "Excellent", color: "text-emerald-600", bg: "bg-emerald-100", icon: <FaMedal /> }
    if (score >= 70) return { text: "Good", color: "text-blue-600", bg: "bg-blue-100", icon: <FaStar /> }
    if (score >= 50) return { text: "Average", color: "text-amber-600", bg: "bg-amber-100", icon: <FaFire /> }
    return { text: "Needs Improvement", color: "text-rose-600", bg: "bg-rose-100", icon: <FaExclamationTriangle /> }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100 p-8 font-['Inter', 'system-ui', 'sans-serif']">
      
      {/* Header with Logout Button */}
      <div className="mb-10">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-6xl font-black bg-gradient-to-r from-sky-800 via-blue-800 to-indigo-800 bg-clip-text text-transparent tracking-tight">
              Student Analytics
            </h1>
            <p className="text-sky-700/70 text-lg font-light tracking-wide">Real-time academic performance tracker</p>
          </div>
          
          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="bg-white/30 backdrop-blur-xl hover:bg-white/40 text-sky-700 font-bold rounded-xl px-6 py-3 flex items-center gap-2 transition-all duration-300 border border-white/50 hover:border-white/80 shadow-lg hover:shadow-xl group"
          >
            <FaSignOutAlt className="text-lg group-hover:translate-x-1 transition-transform" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Profile + Score Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        
        {/* Student Profile Card */}
        <div className="group bg-white/30 backdrop-blur-xl rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/50 hover:border-white/80 hover:bg-white/40">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-gradient-to-br from-sky-400 to-blue-500 rounded-2xl text-white shadow-lg shadow-sky-200/50 group-hover:scale-110 transition-transform duration-300">
              <FaUserGraduate size={30} />
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold text-sky-600 uppercase tracking-wider">Student</p>
              <h2 className="text-xl font-bold text-sky-900 mt-1 font-['Poppins']">{data.student.name}</h2>
              <p className="text-sm text-sky-600/80 mt-1 font-mono tracking-wider">{data.student.register_no}</p>
            </div>
          </div>
        </div>

        {/* Attendance Card */}
        <div className="group bg-white/30 backdrop-blur-xl rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/50 hover:border-white/80 hover:bg-white/40">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-gradient-to-br from-emerald-400 to-green-500 rounded-2xl text-white shadow-lg shadow-emerald-200/50 group-hover:scale-110 transition-transform duration-300">
              <FaCalendarCheck size={30} />
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold text-sky-600 uppercase tracking-wider">Attendance</p>
              <div className="flex items-baseline mt-1">
                <h2 className="text-3xl font-black text-sky-900">{data.attendance_percent}%</h2>
                <span className={`ml-2 text-sm font-bold flex items-center px-2 py-1 rounded-full ${
                  data.attendance_percent >= 75 ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                }`}>
                  
                </span>
              </div>
              <p className="text-xs text-sky-600/70 mt-2 font-medium">Overall Attendance</p>
              <div className="w-full bg-sky-200/50 rounded-full h-2 mt-3">
                <div 
                  className="bg-gradient-to-r from-emerald-400 to-green-500 h-2 rounded-full transition-all duration-700"
                  style={{ width: `${data.attendance_percent}%` }}
                />
              </div>
              <div className="flex justify-between mt-2 text-xs text-sky-600">
                <span>Present: {data.present_days}</span>
                <span>Total: {data.total_days}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Engagement Card */}
        <div className="group bg-white/30 backdrop-blur-xl rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/50 hover:border-white/80 hover:bg-white/40">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-gradient-to-br from-violet-400 to-purple-500 rounded-2xl text-white shadow-lg shadow-violet-200/50 group-hover:scale-110 transition-transform duration-300">
              <FaChartLine size={30} />
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold text-sky-600 uppercase tracking-wider">Engagement</p>
              <h2 className="text-3xl font-black text-sky-900 mt-1">{data.engagement}</h2>
              <div className="flex items-center mt-2 space-x-2">
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                  data.engagement >= 80 ? 'bg-emerald-100 text-emerald-700' :
                  data.engagement >= 60 ? 'bg-blue-100 text-blue-700' :
                  'bg-amber-100 text-amber-700'
                }`}>
                  {data.engagement >= 80 ? 'High' : data.engagement >= 60 ? 'Medium' : 'Low'} Activity
                </span>
              </div>
              <div className="w-full bg-sky-200/50 rounded-full h-2 mt-3">
                <div 
                  className="bg-gradient-to-r from-violet-400 to-purple-500 h-2 rounded-full transition-all duration-700"
                  style={{ width: `${data.engagement}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Risk Card - Dynamic */}
        <div className={`group rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 ${getRiskColor(data.risk)}`}>
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-white/30 rounded-2xl backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
              {getRiskIcon(data.risk)}
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold text-white/90 uppercase tracking-wider">Risk Level</p>
              <h2 className="text-2xl font-black text-white mt-1 font-['Poppins']">{data.risk}</h2>
              <p className="text-xs text-white/80 mt-2 font-medium">
                {data.risk === "Safe" ? "🌟 Performing Well" : "⚠️ Action Needed"}
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Rest of the dashboard content remains exactly the same */}
      {/* Attendance Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        
        {/* Attendance Summary */}
        <div className="bg-white/30 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50">
          <h2 className="text-2xl font-bold text-sky-900 mb-6 flex items-center">
            <FaCalendarCheck className="text-sky-500 mr-3" size={28} />
            Attendance Summary
          </h2>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-sky-100 to-blue-100 rounded-2xl p-6 border border-white/60">
              <p className="text-sm font-medium text-sky-700 mb-1">Total Days</p>
              <p className="text-5xl font-black text-sky-900">{data.total_days}</p>
            </div>
            <div className="bg-gradient-to-br from-emerald-100 to-green-100 rounded-2xl p-6 border border-white/60">
              <p className="text-sm font-medium text-emerald-700 mb-1">Present</p>
              <p className="text-5xl font-black text-emerald-600">{data.present_days}</p>
            </div>
            <div className="bg-gradient-to-br from-rose-100 to-red-100 rounded-2xl p-6 border border-white/60 col-span-2">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium text-rose-700 mb-1">Absent</p>
                  <p className="text-5xl font-black text-rose-500">{data.total_days - data.present_days}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-sky-700">Attendance Rate</p>
                  <p className="text-3xl font-black text-sky-900">{((data.present_days / data.total_days) * 100).toFixed(1)}%</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="bg-white/30 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50">
          <h2 className="text-2xl font-bold text-sky-900 mb-6 flex items-center">
            <FaChartLine className="text-purple-500 mr-3" size={28} />
            Attendance Distribution
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={[
                  { name: "Present", value: data.present_days },
                  { name: "Absent", value: data.total_days - data.present_days }
                ]}
                dataKey="value"
                outerRadius={110}
                innerRadius={70}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(1)}%`}
                paddingAngle={8}
                labelLine={{ stroke: '#0284c7', strokeWidth: 1 }}
              >
                <Cell fill="#10B981" />
                <Cell fill="#EF4444" />
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255,255,255,0.9)', 
                  backdropFilter: 'blur(8px)',
                  borderRadius: '16px',
                  border: '1px solid rgba(255,255,255,0.5)',
                  boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                  padding: '12px'
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* Marks Chart */}
      <div className="bg-white/30 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50 mb-10">
        <h2 className="text-2xl font-bold text-sky-900 mb-6 flex items-center">
          <FaTasks className="text-sky-500 mr-3" size={28} />
          Academic Performance Overview
        </h2>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart
            data={[
              { name: "Internal 1", value: data.internal_marks?.internal1 },
              { name: "Internal 2", value: data.internal_marks?.internal2 },
              { name: "Assignment 1", value: data.assignment_marks?.assignment1 },
              { name: "Assignment 2", value: data.assignment_marks?.assignment2 }
            ]}
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
          >
            <XAxis 
              dataKey="name" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#0369a1', fontSize: 13, fontWeight: '500' }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#0369a1', fontSize: 13, fontWeight: '500' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(255,255,255,0.9)', 
                backdropFilter: 'blur(8px)',
                borderRadius: '16px',
                border: '1px solid rgba(255,255,255,0.5)',
                boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                padding: '12px'
              }}
            />
            <Bar 
              dataKey="value" 
              radius={[12, 12, 0, 0]}
              animationDuration={2000}
            >
              {[
                { value: data.internal_marks?.internal1 },
                { value: data.internal_marks?.internal2 },
                { value: data.assignment_marks?.assignment1 },
                { value: data.assignment_marks?.assignment2 }
              ].map((entry, index) => (
                <Cell key={`cell-${index}`} fill={
                  entry.value >= 85 ? '#10B981' :
                  entry.value >= 70 ? '#3B82F6' :
                  entry.value >= 50 ? '#F59E0B' : '#EF4444'
                } />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        
        {/* Legend */}
        <div className="flex flex-wrap gap-4 mt-6 justify-center">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full bg-emerald-500"></div>
            <span className="text-sm font-medium text-sky-800">Excellent (85%+)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full bg-blue-500"></div>
            <span className="text-sm font-medium text-sky-800">Good (70-84%)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full bg-amber-500"></div>
            <span className="text-sm font-medium text-sky-800">Average (50-69%)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full bg-rose-500"></div>
            <span className="text-sm font-medium text-sky-800">Needs Improvement (&lt;50%)</span>
          </div>
        </div>
      </div>

      {/* Marks Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        
        {/* Internal Marks */}
        <div className="bg-white/30 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50">
          <h2 className="text-2xl font-bold text-sky-900 mb-6 flex items-center">
            <FaBookOpen className="text-indigo-500 mr-3" size={28} />
            Internal Marks
          </h2>
          <div className="space-y-4">
            {[
              { name: "Internal 1", value: data.internal_marks?.internal1 },
              { name: "Internal 2", value: data.internal_marks?.internal2 }
            ].map((item, idx) => {
              const badge = getPerformanceBadge(item.value)
              return (
                <div key={idx} className="flex justify-between items-center p-5 bg-white/40 rounded-2xl border border-white/60">
                  <span className="font-medium text-sky-800">{item.name}</span>
                  <div className="flex items-center space-x-3">
                    <span className="text-xl font-bold text-sky-900">{item.value}</span>
                    <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${badge.bg} ${badge.color} flex items-center space-x-1`}>
                      {badge.icon}
                      <span className="ml-1">{badge.text}</span>
                    </span>
                  </div>
                </div>
              )
            })}
            <div className="mt-6 p-6 bg-gradient-to-r from-sky-500 to-blue-500 rounded-2xl text-white">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-lg">Average</span>
                <div className="flex items-center space-x-3">
                  <span className="text-3xl font-black">{data.internal_marks?.average}</span>
                  <span className="text-sm bg-white/30 px-3 py-1 rounded-full">
                    {data.internal_marks?.average >= 75 ? 'Good' : 'Needs Work'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Assignment Marks */}
        <div className="bg-white/30 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50">
          <h2 className="text-2xl font-bold text-sky-900 mb-6 flex items-center">
            <FaTasks className="text-emerald-500 mr-3" size={28} />
            Assignment Marks
          </h2>
          <div className="space-y-4">
            {[
              { name: "Assignment 1", value: data.assignment_marks?.assignment1 },
              { name: "Assignment 2", value: data.assignment_marks?.assignment2 }
            ].map((item, idx) => {
              const badge = getPerformanceBadge(item.value)
              return (
                <div key={idx} className="flex justify-between items-center p-5 bg-white/40 rounded-2xl border border-white/60">
                  <span className="font-medium text-sky-800">{item.name}</span>
                  <div className="flex items-center space-x-3">
                    <span className="text-xl font-bold text-sky-900">{item.value}</span>
                    <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${badge.bg} ${badge.color} flex items-center space-x-1`}>
                      {badge.icon}
                      <span className="ml-1">{badge.text}</span>
                    </span>
                  </div>
                </div>
              )
            })}
            <div className="mt-6 p-6 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl text-white">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-lg">Average</span>
                <div className="flex items-center space-x-3">
                  <span className="text-3xl font-black">{data.assignment_marks?.average}</span>
                  <span className="text-sm bg-white/30 px-3 py-1 rounded-full">
                    {data.assignment_marks?.average >= 75 ? 'Good' : 'Needs Work'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Risk Alert */}
      <div className={`rounded-3xl p-8 shadow-xl mb-10 backdrop-blur-xl ${
        data.risk === "High Risk" ? "bg-gradient-to-br from-rose-400/90 to-red-500/90" :
        data.risk === "Attendance Risk" ? "bg-gradient-to-br from-amber-400/90 to-orange-500/90" :
        data.risk === "Marks Risk" ? "bg-gradient-to-br from-yellow-400/90 to-amber-500/90" :
        "bg-gradient-to-br from-emerald-400/90 to-teal-500/90"
      }`}>
        <div className="flex items-start space-x-5">
          <div className="p-4 bg-white/30 rounded-2xl backdrop-blur-sm">
            {getRiskIcon(data.risk)}
          </div>
          <div className="flex-1">
            <h2 className="text-white text-2xl font-bold mb-2">Risk Alert</h2>
            <p className="text-white/90 text-xl leading-relaxed font-light">
              {data.risk === "High Risk" &&
                "⚠️ Your attendance and marks are both low. Please contact your class advisor immediately for academic support."}
              {data.risk === "Attendance Risk" &&
                "📚 Your attendance is below 75%. Regular attendance is crucial for academic success. Attend classes regularly."}
              {data.risk === "Marks Risk" &&
                "📝 Your internal marks are low. Consider meeting with your professors and utilizing academic resources."}
              {data.risk === "Safe" &&
                "🌟 You are performing well! Keep up the excellent work and maintain your current momentum."}
            </p>
          </div>
        </div>
      </div>

      {/* Attendance History */}
      <div className="bg-white/30 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50">
        <h2 className="text-2xl font-bold text-sky-900 mb-6 flex items-center">
          <FaHistory className="text-sky-500 mr-3" size={28} />
          Attendance History
        </h2>
        <div className="overflow-x-auto rounded-2xl">
          <table className="w-full">
            <thead>
              <tr className="bg-white/40 border-b border-white/60">
                <th className="text-left py-4 px-6 text-sm font-bold text-sky-800 uppercase tracking-wider">Date</th>
                <th className="text-left py-4 px-6 text-sm font-bold text-sky-800 uppercase tracking-wider">Status</th>
                <th className="text-left py-4 px-6 text-sm font-bold text-sky-800 uppercase tracking-wider">Week</th>
                <th className="text-left py-4 px-6 text-sm font-bold text-sky-800 uppercase tracking-wider">Day</th>
              </tr>
            </thead>
            <tbody>
              {data.attendance_records.map((a, i) => {
                const date = new Date(a.date)
                return (
                  <tr key={i} className="border-b border-white/40 hover:bg-white/40 transition-colors duration-300">
                    <td className="py-4 px-6 text-sky-900 font-medium">
                      {date.toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-bold ${
                        a.status === "Present" 
                          ? "bg-emerald-100/80 text-emerald-700" 
                          : "bg-rose-100/80 text-rose-700"
                      }`}>
                        <span className={`w-2.5 h-2.5 rounded-full mr-2 ${
                          a.status === "Present" ? "bg-emerald-500" : "bg-rose-500"
                        }`} />
                        {a.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-sky-700 font-medium">
                      Week {Math.ceil(date.getDate() / 7)}
                    </td>
                    <td className="py-4 px-6 text-sky-700 font-medium">
                      {date.toLocaleDateString('en-US', { weekday: 'long' })}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        
        {/* Summary Footer */}
        <div className="mt-8 pt-6 border-t border-white/60">
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white/40 rounded-xl p-4 text-center">
              <p className="text-sm text-sky-600 mb-1">Total Records</p>
              <p className="text-2xl font-black text-sky-900">{data.attendance_records.length}</p>
            </div>
            <div className="bg-emerald-100/40 rounded-xl p-4 text-center">
              <p className="text-sm text-emerald-600 mb-1">Present</p>
              <p className="text-2xl font-black text-emerald-600">
                {data.attendance_records.filter(r => r.status === "Present").length}
              </p>
            </div>
            <div className="bg-rose-100/40 rounded-xl p-4 text-center">
              <p className="text-sm text-rose-600 mb-1">Absent</p>
              <p className="text-2xl font-black text-rose-500">
                {data.attendance_records.filter(r => r.status !== "Present").length}
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default StudentDashboard