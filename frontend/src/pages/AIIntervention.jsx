import { useState } from "react"
import { 
  FaRobot, 
  FaUserGraduate, 
  FaExclamationTriangle,
  FaShieldAlt,
  FaChartLine,
  FaLightbulb,
  FaIdCard,
  FaArrowRight,
  FaInfoCircle
} from "react-icons/fa"

function AIIntervention() {
  const [reg, setReg] = useState("")
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const getAdvice = async () => {
    if (!reg.trim()) {
      alert("Please enter a register number")
      return
    }

    setLoading(true)
    try {
      const res = await fetch(`http://127.0.0.1:5000/ai-intervention/${reg}`)
      const data = await res.json()
      setResult(data)
    } catch (error) {
      console.error("Error fetching advice:", error)
      alert("Error generating AI advice")
    } finally {
      setLoading(false)
    }
  }

  const getRiskBadge = (risk) => {
    switch(risk) {
      case "High Risk":
        return {
          bg: "bg-rose-100",
          text: "text-rose-700",
          border: "border-rose-300",
          icon: <FaExclamationTriangle className="text-rose-600" />
        }
      case "Medium Risk":
        return {
          bg: "bg-amber-100",
          text: "text-amber-700",
          border: "border-amber-300",
          icon: <FaChartLine className="text-amber-600" />
        }
      case "Low Risk":
        return {
          bg: "bg-emerald-100",
          text: "text-emerald-700",
          border: "border-emerald-300",
          icon: <FaShieldAlt className="text-emerald-600" />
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100 p-8 font-['Inter', 'system-ui', 'sans-serif']">

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl text-white shadow-lg">
            <FaRobot size={28} />
          </div>
          <div>
            <h1 className="text-4xl font-black text-sky-900 tracking-tight">
              AI Intervention Recommendation
            </h1>
            <p className="text-sky-600 text-base mt-2 font-semibold">Personalized AI advice for student success</p>
          </div>
        </div>
      </div>

      {/* Search Section */}
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-sky-200 p-6 mb-6">
        <div className="flex flex-col md:flex-row items-center gap-4">
          
          {/* Register Number Input */}
          <div className="relative flex-1">
            <FaIdCard className="absolute left-4 top-1/2 transform -translate-y-1/2 text-sky-400 text-lg" />
            <input
              type="text"
              placeholder="Enter Register Number"
              className="w-full pl-12 pr-4 py-4 bg-sky-50/80 border-2 border-sky-200 rounded-xl text-sky-900 placeholder-sky-400 text-base font-bold focus:outline-none focus:border-sky-500 focus:bg-white transition-all"
              value={reg}
              onChange={(e) => setReg(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && getAdvice()}
            />
          </div>

          {/* Generate Button */}
          <button
            onClick={getAdvice}
            disabled={loading}
            className="bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white px-8 py-4 rounded-xl text-base font-bold transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed min-w-[180px] flex items-center justify-center gap-2"
          >
            <FaRobot className="text-lg" />
            <span>{loading ? "Generating..." : "Generate AI Advice"}</span>
          </button>

        </div>

        {/* Info Tip */}
        <div className="mt-4 text-sm text-sky-600 bg-sky-50/80 p-3 rounded-lg border border-sky-200 font-medium">
          <span>Enter a valid register number to get personalized AI intervention recommendations</span>
        </div>
      </div>

      {/* Results Section */}
      {result && (
        <div className="animate-fadeIn">
          {/* Student Info Card */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-sky-200 p-6 mb-6">
            <div className="flex items-center gap-4 mb-5">
              <div className="p-3 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl text-white shadow-md">
                <FaUserGraduate size={22} />
              </div>
              <div>
                <h2 className="text-xl font-black text-sky-900">{result.student}</h2>
                <p className="text-sky-600 font-semibold text-xs mt-1">Student Details</p>
              </div>
            </div>

            {/* Risk Badge */}
            <div className="flex items-center gap-3 mb-5">
              <span className="text-sm font-bold text-sky-700">Risk Level:</span>
              {(() => {
                const badge = getRiskBadge(result.risk)
                return (
                  <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border ${badge.bg} ${badge.text} ${badge.border}`}>
                    {badge.icon}
                    {result.risk}
                  </span>
                )
              })()}
            </div>

            {/* AI Advice Card */}
            <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-xl p-5 border border-sky-200">
              <div className="flex gap-3">
                <div className="p-2 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg text-white shadow-md h-fit">
                  <FaLightbulb size={18} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-sky-900 text-base mb-2">AI Recommendation</h3>
                  <p className="text-sky-800 font-medium text-sm leading-relaxed">
                    {result.ai_advice}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="bg-sky-50/80 rounded-lg p-3 text-center border border-sky-200">
                <p className="text-xs font-bold text-sky-600">Register No</p>
                <p className="text-sm font-black text-sky-900 mt-1 font-mono truncate">{reg}</p>
              </div>
              <div className="bg-sky-50/80 rounded-lg p-3 text-center border border-sky-200">
                <p className="text-xs font-bold text-sky-600">Risk Status</p>
                <p className="text-sm font-black text-sky-900 mt-1">{result.risk}</p>
              </div>
              <div className="bg-sky-50/80 rounded-lg p-3 text-center border border-sky-200">
                <p className="text-xs font-bold text-sky-600">Generated</p>
                <p className="text-sm font-black text-sky-900 mt-1">AI Powered</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3">
            <button
              onClick={() => {
                setReg("")
                setResult(null)
              }}
              className="bg-white hover:bg-sky-50 text-sky-700 px-5 py-2.5 rounded-lg text-sm font-bold transition-all border-2 border-sky-200"
            >
              Clear
            </button>
            <button
              onClick={() => {
                setReg("")
                setResult(null)
              }}
              className="bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-bold transition-all shadow-md flex items-center gap-2"
            >
              <FaRobot className="text-sm" />
              New Search
            </button>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!result && !loading && (
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-sky-200 p-10 text-center">
          <div className="flex flex-col items-center gap-3">
            <div className="p-4 bg-gradient-to-br from-sky-100 to-blue-100 rounded-full">
              <FaRobot className="text-4xl text-sky-400" />
            </div>
            <h3 className="text-lg font-black text-sky-900">No Results Yet</h3>
            <p className="text-sky-600 font-medium text-sm max-w-md">
              Enter a register number above and click "Generate AI Advice" to get personalized recommendations
            </p>
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-sky-200 p-10 text-center">
          <div className="flex flex-col items-center gap-3">
            <div className="animate-spin rounded-full h-12 w-12 border-3 border-sky-200 border-t-sky-600"></div>
            <h3 className="text-lg font-black text-sky-900">Generating AI Advice...</h3>
            <p className="text-sky-600 font-medium text-sm">Analyzing student data</p>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>

    </div>
  )
}

export default AIIntervention