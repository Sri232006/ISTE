import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import Students from "./Students"
import Attendance from "./Attendance"
import Marks from "./Marks"
import Assignments from "./Assignments"
import AIRisk from "./AIRisk"
import AIIntervention from "./AIIntervention"

import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  Legend,
  ResponsiveContainer
} from "recharts"

import { 
  FaUsers, 
  FaExclamationTriangle, 
  FaChartLine,
  FaChalkboardTeacher,
  FaBookOpen,
  FaClipboardList,
  FaRobot,
  FaBell,
  FaUserGraduate,
  FaArrowUp,
  FaArrowDown,
  FaSignOutAlt
} from "react-icons/fa"

function TeacherDashboard() {
  const [page, setPage] = useState("dashboard")
  const [classes, setClasses] = useState([])
  const [selectedClass, setSelectedClass] = useState("")
  const [data, setData] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem("token")
    if (!token) {
      navigate("/login")
      return
    }
    loadClasses()
  }, [navigate])

  const loadClasses = async () => {
    const token = localStorage.getItem("token")
    try {
      const res = await fetch("http://127.0.0.1:5000/teacher/classes", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      
      if (res.status === 401) {
        // Unauthorized - token invalid or expired
        handleLogout()
        return
      }
      
      const d = await res.json()
      setClasses(d)
    } catch (error) {
      console.error("Error loading classes:", error)
    }
  }

  const loadDashboard = async (cls) => {
    const token = localStorage.getItem("token")
    try {
      const res = await fetch(
        `http://127.0.0.1:5000/teacher/dashboard/${cls}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )
      
      if (res.status === 401) {
        handleLogout()
        return
      }
      
      const d = await res.json()
      setData(d)
      setSelectedClass(cls)
    } catch (error) {
      console.error("Error loading dashboard:", error)
    }
  }

  const handleLogout = () => {
    // 1️⃣ Remove token from localStorage
    localStorage.removeItem("token")
    localStorage.removeItem("teacher")
    
    // 2️⃣ Redirect to login page
    navigate("/login")
  }

  const menuItem = (name, label, icon) => (
    <li
      onClick={() => setPage(name)}
      className={`cursor-pointer px-4 py-3 rounded-xl transition-all duration-300 flex items-center space-x-3
        ${page === name
          ? "bg-white/30 backdrop-blur text-white font-semibold shadow-lg"
          : "hover:bg-white/10 text-white/80 hover:text-white"
        }`}
    >
      <span className="text-lg">{icon}</span>
      <span>{label}</span>
    </li>
  )

  const getRiskColor = (value) => {
    if (value >= 75) return "text-emerald-600"
    if (value >= 50) return "text-amber-600"
    return "text-rose-600"
  }

  const getPerformanceBadge = (value) => {
    if (value >= 75) return { text: "Good", color: "bg-emerald-100 text-emerald-700" }
    if (value >= 50) return { text: "Average", color: "bg-amber-100 text-amber-700" }
    return { text: "Low", color: "bg-rose-100 text-rose-700" }
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100 font-['Inter', 'system-ui', 'sans-serif']">

      {/* SIDEBAR - Enhanced with better gradients */}
      <div className="w-72 bg-gradient-to-b from-sky-600 via-blue-600 to-indigo-700 backdrop-blur-xl text-white p-8 shadow-2xl flex flex-col">
        <div className="mb-12">
          <h2 className="text-3xl font-black tracking-tight mb-2 flex items-center space-x-2">
            <FaChalkboardTeacher className="text-white/90" />
            <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">Teacher Panel</span>
          </h2>
          <div className="h-1 w-20 bg-white/30 rounded-full"></div>
        </div>

        <ul className="space-y-2 flex-1">
          {menuItem("dashboard", "Dashboard", <FaChartLine />)}
          {menuItem("students", "Students", <FaUsers />)}
          {menuItem("attendance", "Attendance", <FaClipboardList />)}
          {menuItem("marks", "Marks", <FaBookOpen />)}
          {menuItem("assignments", "Assignments", <FaClipboardList />)}
          {menuItem("risk", "AI Risk", <FaRobot />)}
          {menuItem("ai-intervention", "AI Intervention", <FaRobot />)}
        </ul>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="mt-auto mb-4 w-full bg-white/10 hover:bg-white/20 text-white rounded-xl p-4 flex items-center justify-center gap-2 transition-all duration-300 border border-white/20 hover:border-white/40 group"
        >
          <FaSignOutAlt className="text-lg group-hover:translate-x-1 transition-transform" />
          <span className="font-bold">Logout</span>
        </button>

        {/* Footer with Selected Class */}
        <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
          <p className="text-sm text-white/70">Selected Class</p>
          <p className="font-bold text-lg">{selectedClass || "Not selected"}</p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-10 overflow-y-auto">
        
        {page === "dashboard" && (
          <div className="space-y-8">
            
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-5xl font-black bg-gradient-to-r from-sky-800 via-blue-800 to-indigo-800 bg-clip-text text-transparent tracking-tight">
                  Teacher Dashboard
                </h1>
                <p className="text-sky-700/70 text-lg font-light mt-2">Monitor and manage your class performance</p>
              </div>
              {selectedClass && (
                <div className="bg-white/30 backdrop-blur-xl rounded-2xl px-6 py-3 border border-white/50">
                  {/* Empty div - can be removed if not needed */}
                </div>
              )}
            </div>

            {/* YOUR CLASSES - Enhanced */}
            <div className="bg-white/30 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50">
              <h2 className="text-2xl font-bold text-sky-900 mb-6 flex items-center">
                <FaUsers className="text-sky-500 mr-3" size={28} />
                Your Class
              </h2>
              <div className="flex gap-4 flex-wrap">
                {classes.map((c, i) => (
                  <button
                    key={i}
                    onClick={() => loadDashboard(c)}
                    className={`group relative px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105
                      ${selectedClass === c 
                        ? 'bg-gradient-to-r from-sky-500 to-blue-500 text-white shadow-xl shadow-blue-200' 
                        : 'bg-white/40 hover:bg-white/60 text-sky-800 border border-white/60 hover:border-white'
                      }`}
                  >
                    <span className="relative z-10">{c}</span>
                    {selectedClass === c && (
                      <span className="absolute inset-0 rounded-xl bg-white/20 animate-pulse"></span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {data && (
              <div className="space-y-8">
                
                {/* STAT CARDS - Enhanced */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Students Card */}
                  <div className="group bg-white/30 backdrop-blur-xl rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/50 hover:border-white/80 hover:bg-white/40">
                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-gradient-to-br from-sky-400 to-blue-500 rounded-2xl text-white shadow-lg shadow-sky-200/50 group-hover:scale-110 transition-transform duration-300">
                        <FaUsers size={30} />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-sky-600 uppercase tracking-wider">Total Students</p>
                        <h2 className="text-4xl font-black text-sky-900 mt-1">{data.students}</h2>
                        <div className="flex items-center mt-2">
                          <span className="text-xs text-emerald-600 bg-emerald-100 px-2 py-1 rounded-full">Active</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* High Risk Card */}
                  <div className="group bg-white/30 backdrop-blur-xl rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/50 hover:border-white/80 hover:bg-white/40">
                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-gradient-to-br from-rose-400 to-red-500 rounded-2xl text-white shadow-lg shadow-rose-200/50 group-hover:scale-110 transition-transform duration-300">
                        <FaExclamationTriangle size={30} />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-sky-600 uppercase tracking-wider">High Risk</p>
                        <h2 className="text-4xl font-black text-rose-500 mt-1">{data.high_risk.length}</h2>
                        <div className="flex items-center mt-2">
                          <span className="text-xs text-rose-600 bg-rose-100 px-2 py-1 rounded-full">Need attention</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Engagement Card */}
                  <div className="group bg-white/30 backdrop-blur-xl rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/50 hover:border-white/80 hover:bg-white/40">
                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-gradient-to-br from-emerald-400 to-green-500 rounded-2xl text-white shadow-lg shadow-emerald-200/50 group-hover:scale-110 transition-transform duration-300">
                        <FaChartLine size={30} />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-sky-600 uppercase tracking-wider">Avg Engagement</p>
                        <h2 className="text-4xl font-black text-emerald-600 mt-1">
                          {Math.round(data.engagement.reduce((a, b) => a + b, 0) / data.engagement.length)}%
                        </h2>
                        <div className="w-full bg-sky-200/50 rounded-full h-2 mt-2">
                          <div 
                            className="bg-gradient-to-r from-emerald-400 to-green-500 h-2 rounded-full transition-all duration-700"
                            style={{ width: `${Math.round(data.engagement.reduce((a, b) => a + b, 0) / data.engagement.length)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Rest of your dashboard JSX remains exactly the same */}
                {/* CHARTS SECTION */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  
                  {/* ATTENDANCE PIE CHART */}
                  <div className="bg-white/30 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50">
                    <h3 className="text-2xl font-bold text-sky-900 mb-6 flex items-center">
                      <FaClipboardList className="text-purple-500 mr-3" size={28} />
                      Attendance Distribution
                    </h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={[
                            { name: "Low (<75%)", value: data.attendance[0] },
                            { name: "Medium (75-85%)", value: data.attendance[1] },
                            { name: "High (>85%)", value: data.attendance[2] }
                          ]}
                          dataKey="value"
                          outerRadius={100}
                          innerRadius={60}
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(1)}%`}
                          paddingAngle={5}
                        >
                          <Cell fill="#EF4444" />
                          <Cell fill="#F59E0B" />
                          <Cell fill="#10B981" />
                        </Pie>
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'rgba(255,255,255,0.9)', 
                            backdropFilter: 'blur(8px)',
                            borderRadius: '16px',
                            border: '1px solid rgba(255,255,255,0.5)',
                            boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)'
                          }}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                    
                    {/* Legend Stats */}
                    <div className="grid grid-cols-3 gap-2 mt-4">
                      <div className="text-center">
                        <div className="w-3 h-3 bg-red-500 rounded-full mx-auto mb-1"></div>
                        <p className="text-xs text-gray-600">Low: {data.attendance[0]}</p>
                      </div>
                      <div className="text-center">
                        <div className="w-3 h-3 bg-amber-500 rounded-full mx-auto mb-1"></div>
                        <p className="text-xs text-gray-600">Medium: {data.attendance[1]}</p>
                      </div>
                      <div className="text-center">
                        <div className="w-3 h-3 bg-emerald-500 rounded-full mx-auto mb-1"></div>
                        <p className="text-xs text-gray-600">High: {data.attendance[2]}</p>
                      </div>
                    </div>
                  </div>

                  {/* INTERNAL MARKS BAR CHART */}
                  <div className="bg-white/30 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50">
                    <h3 className="text-2xl font-bold text-sky-900 mb-6 flex items-center">
                      <FaBookOpen className="text-indigo-500 mr-3" size={28} />
                      Internal Marks Performance
                    </h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart
                        data={[
                          { name: "Low (<50)", value: data.internal[0] },
                          { name: "Average (50-75)", value: data.internal[1] },
                          { name: "Good (>75)", value: data.internal[2] }
                        ]}
                        margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                      >
                        <XAxis 
                          dataKey="name" 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: '#0369a1', fontSize: 12, fontWeight: '500' }}
                        />
                        <YAxis 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: '#0369a1', fontSize: 12, fontWeight: '500' }}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'rgba(255,255,255,0.9)', 
                            backdropFilter: 'blur(8px)',
                            borderRadius: '16px',
                            border: '1px solid rgba(255,255,255,0.5)'
                          }}
                        />
                        <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                          <Cell fill="#EF4444" />
                          <Cell fill="#F59E0B" />
                          <Cell fill="#3B82F6" />
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                    
                    {/* Stats Summary */}
                    <div className="mt-4 p-4 bg-white/40 rounded-xl">
                      <p className="text-sm text-sky-700">Total Students: <span className="font-bold text-sky-900">{data.internal.reduce((a, b) => a + b, 0)}</span></p>
                    </div>
                  </div>

                  {/* ASSIGNMENT BAR CHART */}
                  <div className="bg-white/30 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50">
                    <h3 className="text-2xl font-bold text-sky-900 mb-6 flex items-center">
                      <FaClipboardList className="text-emerald-500 mr-3" size={28} />
                      Assignment Performance
                    </h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart
                        data={[
                          { name: "Low (<50)", value: data.assignment[0] },
                          { name: "Average (50-75)", value: data.assignment[1] },
                          { name: "Good (>75)", value: data.assignment[2] }
                        ]}
                        margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                      >
                        <XAxis 
                          dataKey="name" 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: '#0369a1', fontSize: 12, fontWeight: '500' }}
                        />
                        <YAxis 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: '#0369a1', fontSize: 12, fontWeight: '500' }}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'rgba(255,255,255,0.9)', 
                            backdropFilter: 'blur(8px)',
                            borderRadius: '16px',
                            border: '1px solid rgba(255,255,255,0.5)'
                          }}
                        />
                        <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                          <Cell fill="#EF4444" />
                          <Cell fill="#F59E0B" />
                          <Cell fill="#10B981" />
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                    
                    {/* Stats Summary */}
                    <div className="mt-4 p-4 bg-white/40 rounded-xl">
                      <p className="text-sm text-sky-700">Total Students: <span className="font-bold text-sky-900">{data.assignment.reduce((a, b) => a + b, 0)}</span></p>
                    </div>
                  </div>

                  {/* ATTENDANCE TREND LINE CHART */}
                  <div className="bg-white/30 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50">
                    <h3 className="text-2xl font-bold text-sky-900 mb-6 flex items-center">
                      <FaChartLine className="text-blue-500 mr-3" size={28} />
                      Attendance Trend
                    </h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart
                        data={data.trend.map((v, i) => ({
                          day: `Day ${i + 1}`,
                          value: v
                        }))}
                        margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                      >
                        <XAxis 
                          dataKey="day" 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: '#0369a1', fontSize: 12, fontWeight: '500' }}
                        />
                        <YAxis 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: '#0369a1', fontSize: 12, fontWeight: '500' }}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'rgba(255,255,255,0.9)', 
                            backdropFilter: 'blur(8px)',
                            borderRadius: '16px',
                            border: '1px solid rgba(255,255,255,0.5)'
                          }}
                        />
                        <Line
                          type="monotone"
                          dataKey="value"
                          stroke="#2563EB"
                          strokeWidth={4}
                          dot={{ r: 6, fill: '#2563EB', strokeWidth: 2, stroke: 'white' }}
                          activeDot={{ r: 8, fill: '#2563EB' }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                    
                    {/* Trend Stats */}
                    <div className="mt-4 flex justify-between items-center p-4 bg-white/40 rounded-xl">
                      <span className="text-sm text-sky-700">Average Trend</span>
                      <span className="font-bold text-sky-900">
                        {Math.round(data.trend.reduce((a, b) => a + b, 0) / data.trend.length)}%
                      </span>
                    </div>
                  </div>

                </div>

                {/* ALERT SECTION */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
                  
                  {/* EARLY WARNING SYSTEM */}
                  <div className="bg-white/30 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50">
                    <h3 className="text-2xl font-bold text-amber-600 mb-6 flex items-center">
                      <FaBell className="mr-3" size={28} />
                      Early Warning System
                    </h3>
                    <div className="space-y-3">
                      {data.critical.length > 0 ? (
                        data.critical.map((s, i) => (
                          <div key={i} className="group bg-white/40 hover:bg-white/60 rounded-xl p-4 border border-white/60 transition-all duration-300">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-bold text-sky-900">{s.name}</p>
                                <p className="text-sm text-amber-600 mt-1">{s.issue}</p>
                              </div>
                              <span className="text-xs bg-amber-100 text-amber-700 px-3 py-1 rounded-full">⚠️ Alert</span>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-sky-600 text-center py-4">No critical issues detected</p>
                      )}
                    </div>
                  </div>

                  {/* HIGH RISK STUDENTS */}
                  <div className="bg-white/30 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50">
                    <h3 className="text-2xl font-bold text-rose-600 mb-6 flex items-center">
                      <FaExclamationTriangle className="mr-3" size={28} />
                      High Risk Students
                    </h3>
                    <div className="space-y-3">
                      {data.high_risk.length > 0 ? (
                        data.high_risk.map((s, i) => (
                          <div key={i} className="group bg-white/40 hover:bg-white/60 rounded-xl p-4 border border-white/60 transition-all duration-300">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <FaUserGraduate className="text-rose-500" />
                                <p className="font-bold text-sky-900">{s}</p>
                              </div>
                              <span className="text-xs bg-rose-100 text-rose-700 px-3 py-1 rounded-full">High Risk</span>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-sky-600 text-center py-4">No high risk students</p>
                      )}
                    </div>
                    
                    {/* Summary */}
                    {data.high_risk.length > 0 && (
                      <div className="mt-6 p-4 bg-rose-100/40 rounded-xl">
                        <p className="text-sm text-rose-700">
                          Total {data.high_risk.length} student{data.high_risk.length > 1 ? 's' : ''} need immediate attention
                        </p>
                      </div>
                    )}
                  </div>

                </div>

                {/* Overall Summary Footer */}
                <div className="bg-gradient-to-r from-sky-500 to-blue-500 rounded-3xl p-6 text-white">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-white/80 text-sm">Total Students</p>
                      <p className="text-3xl font-bold">{data.students}</p>
                    </div>
                    <div>
                      <p className="text-white/80 text-sm">High Risk</p>
                      <p className="text-3xl font-bold">{data.high_risk.length}</p>
                    </div>
                    <div>
                      <p className="text-white/80 text-sm">Critical Alerts</p>
                      <p className="text-3xl font-bold">{data.critical.length}</p>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>
        )}

        {/* Other Pages */}
        {page === "students" && <Students />}
        {page === "attendance" && <Attendance />}
        {page === "marks" && <Marks />}
        {page === "assignments" && <Assignments />}
        {page === "risk" && <AIRisk />}
        {page === "ai-intervention" && <AIIntervention />}
      </div>

    </div>
  )
}

export default TeacherDashboard