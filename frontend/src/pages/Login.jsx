import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  FaSignInAlt, 
  FaUser, 
  FaLock, 
  FaChalkboardTeacher, 
  FaUserGraduate,
  FaIdCard,
  FaBookOpen
} from "react-icons/fa";

function Login() {
  const [role, setRole] = useState("teacher");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Clear any auto-filled values on component mount and set random keys
  useEffect(() => {
    // Force clear on mount
    setUsername("");
    setPassword("");
    
    // Add a small delay to clear again (helps with aggressive autofill)
    const timer = setTimeout(() => {
      setUsername("");
      setPassword("");
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);

  const loginUser = async () => {
    if (!username.trim() || !password.trim()) {
      alert("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          password,
          role
        })
      });

      const data = await res.json();

      if (data.message === "Invalid register number or class") {
        alert("Invalid register number or class");
        return;
      }

      if (data.role === "teacher") {
        localStorage.setItem("teacher", username);
        localStorage.setItem("token", data.token);
        navigate("/teacher-dashboard");
      }

      if (data.role === "student") {
        localStorage.setItem("student", data.register_no);
        localStorage.setItem("token", data.token);
        navigate("/student-dashboard");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Error logging in");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100 font-['Inter', 'system-ui', 'sans-serif'] flex items-center justify-center p-4">

      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-sky-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Login Card */}
      <div className="bg-white backdrop-blur-xl rounded-3xl shadow-2xl border border-sky-200 w-full max-w-md p-8 relative animate-slideInUp">
        
        {/* Decorative Elements */}
        <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-sky-400 to-blue-500 rounded-full opacity-20 blur-xl"></div>
        <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full opacity-20 blur-xl"></div>
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl text-white shadow-lg mb-4">
            <FaSignInAlt size={40} />
          </div>
          <h2 className="text-3xl font-black text-sky-900 mb-2">Welcome Back</h2>
          <p className="text-sky-600 font-medium">Login to access your dashboard</p>
        </div>

        {/* Role Selector */}
        <div className="mb-6">
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => {
                setRole("teacher");
                setUsername("");
                setPassword("");
              }}
              className={`flex items-center justify-center gap-2 py-4 px-4 rounded-xl font-bold text-base transition-all duration-300 ${
                role === "teacher"
                  ? "bg-gradient-to-r from-sky-500 to-blue-500 text-white shadow-lg"
                  : "bg-white text-sky-700 hover:bg-sky-50 border-2 border-sky-200"
              }`}
            >
              <FaChalkboardTeacher />
              <span>Teacher</span>
            </button>
            <button
              onClick={() => {
                setRole("student");
                setUsername("");
                setPassword("");
              }}
              className={`flex items-center justify-center gap-2 py-4 px-4 rounded-xl font-bold text-base transition-all duration-300 ${
                role === "student"
                  ? "bg-gradient-to-r from-sky-500 to-blue-500 text-white shadow-lg"
                  : "bg-white text-sky-700 hover:bg-sky-50 border-2 border-sky-200"
              }`}
            >
              <FaUserGraduate />
              <span>Student</span>
            </button>
          </div>
        </div>

        {/* Form with additional anti-autofill techniques */}
        <div className="space-y-5">
          
          {/* Hidden username field to trick autofill */}
          <input
            type="text"
            name="fakeusername"
            style={{ display: 'none' }}
            tabIndex="-1"
            autoComplete="off"
          />
          
          {/* Hidden password field to trick autofill */}
          <input
            type="password"
            name="fakepassword"
            style={{ display: 'none' }}
            tabIndex="-1"
            autoComplete="off"
          />

          {/* Username/Register Number Input */}
          <div className="relative group">
            {role === "student" ? (
              <FaIdCard className="absolute left-4 top-1/2 transform -translate-y-1/2 text-sky-400 group-focus-within:text-sky-600 transition-colors" />
            ) : (
              <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-sky-400 group-focus-within:text-sky-600 transition-colors" />
            )}
            <input
              type="text"
              name={`username_${Date.now()}`}
              placeholder={role === "student" ? "Enter Register Number" : "Username"}
              className="w-full pl-12 pr-4 py-4 bg-white border-2 border-sky-200 rounded-xl text-sky-900 placeholder-sky-400 text-base font-bold focus:outline-none focus:border-sky-500 transition-all"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && loginUser()}
              autoComplete="new-password"
              readOnly={false}
            />
          </div>

          {/* Password/Class Input */}
          <div className="relative group">
            {role === "student" ? (
              <FaBookOpen className="absolute left-4 top-1/2 transform -translate-y-1/2 text-sky-400 group-focus-within:text-sky-600 transition-colors" />
            ) : (
              <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-sky-400 group-focus-within:text-sky-600 transition-colors" />
            )}
            <input
              type={role === "teacher" ? "password" : "text"}
              name={`password_${Date.now()}`}
              placeholder={role === "student" ? "Enter Class (Example: III CSE)" : "Password"}
              className="w-full pl-12 pr-4 py-4 bg-white border-2 border-sky-200 rounded-xl text-sky-900 placeholder-sky-400 text-base font-bold focus:outline-none focus:border-sky-500 transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && loginUser()}
              autoComplete="new-password"
              readOnly={false}
            />
          </div>

          {/* Login Button */}
          <button
            onClick={loginUser}
            disabled={loading}
            className="w-full bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                <span>Logging in...</span>
              </div>
            ) : (
              <>
                <FaSignInAlt />
                <span>Login</span>
              </>
            )}
          </button>

          {/* Signup Link for Teachers */}
          <div className="text-center mt-6">
            <p className="text-sky-600 font-medium">
              Don't have a teacher account?{" "}
              <button
                onClick={() => navigate("/signup")}
                className="text-sky-700 font-bold hover:text-sky-800 transition-all"
              >
                Create one
              </button>
            </p>
          </div>

          {/* Role-specific info */}
          <div className="mt-6 pt-4 border-t-2 border-sky-200">
            <div className="flex items-center justify-center gap-2 text-sm text-sky-600 font-medium">
              {role === "teacher" ? <FaChalkboardTeacher /> : <FaUserGraduate />}
              <span>Login as {role === "teacher" ? "Teacher" : "Student"}</span>
            </div>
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
  );
}

export default Login;