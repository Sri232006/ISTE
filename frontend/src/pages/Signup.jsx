import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserPlus, FaUser, FaLock, FaArrowRight, FaChalkboardTeacher } from "react-icons/fa";

function Signup() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const signupUser = async () => {
    if (!username.trim() || !password.trim()) {
      alert("Please enter both username and password")
      return
    }

    setLoading(true)
    try {
      const res = await fetch("http://127.0.0.1:5000/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username,
          password
        })
      })

      const data = await res.json()

      if (data.message === "Signup success") {
        alert("✅ Account created successfully!")
        navigate("/login")
      }

      if (data.message === "Username already exists") {
        alert("❌ Username already exists")
      }
    } catch (error) {
      console.error("Signup error:", error)
      alert("Error creating account")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100 font-['Inter', 'system-ui', 'sans-serif'] flex items-center justify-center p-4">

      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-sky-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Signup Card */}
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-sky-200 w-full max-w-md p-8 relative animate-slideInUp">
        
        {/* Decorative Elements */}
        <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-sky-400 to-blue-500 rounded-full opacity-20 blur-xl"></div>
        <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full opacity-20 blur-xl"></div>
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl text-white shadow-lg mb-4">
            <FaUserPlus size={40} />
          </div>
          <h2 className="text-3xl font-black text-sky-900 mb-2">Teacher Signup</h2>
          <p className="text-sky-600 font-medium">Create your account to get started</p>
        </div>

        {/* Form */}
        <div className="space-y-5">
          
          {/* Username Input */}
          <div className="relative group">
            <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-sky-400 group-focus-within:text-sky-600 transition-colors" />
            <input
              type="text"
              placeholder="Username"
              className="w-full pl-12 pr-4 py-4 bg-sky-50 border-2 border-sky-200 rounded-xl text-sky-900 placeholder-sky-400 text-base font-bold focus:outline-none focus:border-sky-500 focus:bg-white transition-all"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && signupUser()}
              autoComplete="off"
            />
          </div>

          {/* Password Input */}
          <div className="relative group">
            <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-sky-400 group-focus-within:text-sky-600 transition-colors" />
            <input
              type="password"
              placeholder="Password"
              className="w-full pl-12 pr-4 py-4 bg-sky-50 border-2 border-sky-200 rounded-xl text-sky-900 placeholder-sky-400 text-base font-bold focus:outline-none focus:border-sky-500 focus:bg-white transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && signupUser()}
              autoComplete="new-password"
            />
          </div>

          {/* Signup Button */}
          <button
            onClick={signupUser}
            disabled={loading}
            className="w-full bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                <span>Creating Account...</span>
              </div>
            ) : (
              <>
                <FaUserPlus />
                <span>Signup</span>
                <FaArrowRight />
              </>
            )}
          </button>

          {/* Login Link */}
          <div className="text-center mt-6">
            <p className="text-sky-600 font-medium">
              Already have an account?{" "}
              <button
                onClick={() => navigate("/login")}
                className="text-sky-700 font-bold hover:text-sky-800 transition-all"
              >
                Login here
              </button>
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideInUp {
          animation: slideInUp 0.5s ease-out;
        }
      `}</style>

    </div>
  )
}

export default Signup