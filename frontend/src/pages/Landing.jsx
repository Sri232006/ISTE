import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { 
  FaChartLine, 
  FaExclamationTriangle, 
  FaRobot, 
  FaUserGraduate,
  FaChalkboardTeacher,
  FaArrowRight,
  FaCheckCircle,
  FaClock,
  FaBookOpen,
  FaUsers,
  FaShieldAlt,
  FaStar,
  FaGithub,
  FaLinkedin,
  FaTwitter
} from "react-icons/fa"

function Landing() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navigate = useNavigate()

  // Scroll to features section
  const scrollToFeatures = () => {
    const featuresSection = document.getElementById('features')
    featuresSection?.scrollIntoView({ behavior: 'smooth' })
  }

  // Scroll to about section
  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about')
    aboutSection?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-indigo-50 font-['Inter', 'system-ui', 'sans-serif']">

      {/* Navigation Bar */}
      <nav className="bg-white/80 backdrop-blur-xl border-b border-sky-200 fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo */}
            <div 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="p-2 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl text-white shadow-md">
                <FaChartLine size={24} />
              </div>
              <span className="text-xl font-black text-sky-900 hidden sm:block">EduAnalytics</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-2">
              <button 
                onClick={scrollToFeatures}
                className="px-5 py-2.5 text-sky-700 font-bold hover:text-sky-900 hover:bg-sky-50 rounded-xl transition-all"
              >
                Features
              </button>
              <button 
                onClick={scrollToAbout}
                className="px-5 py-2.5 text-sky-700 font-bold hover:text-sky-900 hover:bg-sky-50 rounded-xl transition-all"
              >
                About
              </button>
              <button 
                onClick={() => navigate("/login")}
                className="px-5 py-2.5 bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold rounded-xl hover:from-sky-600 hover:to-blue-700 transition-all shadow-md hover:shadow-lg ml-2"
              >
                Login
              </button>  
            </div>

            {/* Mobile menu button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-sky-600 hover:bg-sky-50"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-sky-200">
              <button 
                onClick={() => {
                  scrollToFeatures()
                  setMobileMenuOpen(false)
                }}
                className="block w-full text-left px-4 py-3 text-sky-700 font-bold hover:bg-sky-50 rounded-lg transition-all"
              >
                Features
              </button>
              <button 
                onClick={() => {
                  scrollToAbout()
                  setMobileMenuOpen(false)
                }}
                className="block w-full text-left px-4 py-3 text-sky-700 font-bold hover:bg-sky-50 rounded-lg transition-all"
              >
                About
              </button>
              <button 
                onClick={() => {
                  navigate("/login")
                  setMobileMenuOpen(false)
                }}
                className="block w-full text-left px-4 py-3 bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold rounded-lg hover:from-sky-600 hover:to-blue-700 transition-all mt-2"
              >
                Login
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-sky-100/80 px-4 py-2 rounded-full border border-sky-300">
              <FaShieldAlt className="text-sky-600 text-sm" />
              <span className="text-sm font-bold text-sky-700">Early Dropout Prediction System</span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-black text-sky-900 leading-tight">
              Learning Analytics Dashboard for{' '}
              <span className="bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent">
                Early Dropout Prediction
              </span>
            </h1>
            
            <p className="text-xl text-sky-700 font-medium">
              An intelligent dashboard that analyzes student attendance, academic performance, and engagement to detect early dropout risks and help educators take timely interventions.
            </p>
            
            <p className="text-base text-sky-600 leading-relaxed">
              Our platform uses learning analytics to identify students at risk of dropping out and provides actionable insights for teachers. By monitoring attendance, internal marks, assignments, and engagement levels, the system predicts potential risks and recommends interventions to improve student success.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <button 
                onClick={() => navigate("/login")}
                className="px-8 py-4 bg-gradient-to-r from-sky-600 to-blue-600 text-white font-bold rounded-xl hover:from-sky-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl flex items-center gap-2 text-lg"
              >
                Start Dashboard
                <FaArrowRight />
              </button>
              <button 
                onClick={scrollToFeatures}
                className="px-8 py-4 bg-white border-2 border-sky-300 text-sky-700 font-bold rounded-xl hover:bg-sky-50 transition-all shadow-md hover:shadow-lg text-lg"
              >
                Explore Features
              </button>
            </div>
          </div>

          {/* Right Content - Dashboard Preview */}
          <div className="relative">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-sky-200 p-6 transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="grid grid-cols-2 gap-4">
                <div className="h-32 bg-gradient-to-br from-sky-100 to-blue-100 rounded-xl p-4">
                  <div className="w-8 h-8 bg-sky-500 rounded-lg mb-2"></div>
                  <div className="h-2 w-full bg-sky-200 rounded mb-2"></div>
                  <div className="h-2 w-3/4 bg-sky-200 rounded"></div>
                </div>
                <div className="h-32 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl p-4">
                  <div className="w-8 h-8 bg-indigo-500 rounded-lg mb-2"></div>
                  <div className="h-2 w-full bg-indigo-200 rounded mb-2"></div>
                  <div className="h-2 w-3/4 bg-indigo-200 rounded"></div>
                </div>
                <div className="h-32 bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl p-4">
                  <div className="w-8 h-8 bg-amber-500 rounded-lg mb-2"></div>
                  <div className="h-2 w-full bg-amber-200 rounded mb-2"></div>
                  <div className="h-2 w-3/4 bg-amber-200 rounded"></div>
                </div>
                <div className="h-32 bg-gradient-to-br from-emerald-100 to-green-100 rounded-xl p-4">
                  <div className="w-8 h-8 bg-emerald-500 rounded-lg mb-2"></div>
                  <div className="h-2 w-full bg-emerald-200 rounded mb-2"></div>
                  <div className="h-2 w-3/4 bg-emerald-200 rounded"></div>
                </div>
              </div>
            </div>
            
            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-xl p-3 border-2 border-sky-300">
              <div className="flex items-center gap-2">
                <FaExclamationTriangle className="text-amber-500" />
                <span className="font-bold text-sky-900 text-sm">Risk Detection</span>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl p-3 border-2 border-emerald-300">
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-emerald-500" />
                <span className="font-bold text-sky-900 text-sm">AI Powered</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Features Section */}
      <div id="features" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-sky-900 mb-4">Key Features</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Feature 1 */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-sky-200 p-8 hover:shadow-2xl transition-all group">
            <div className="p-3 bg-gradient-to-br from-sky-400 to-blue-500 rounded-xl text-white w-fit mb-6 group-hover:scale-110 transition-transform">
              <FaChartLine size={28} />
            </div>
            <h3 className="text-xl font-black text-sky-900 mb-3">Learning Analytics Dashboard</h3>
            <p className="text-sky-600 font-medium">Teachers can monitor student attendance, academic performance, and engagement through interactive charts and analytics.</p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-sky-200 p-8 hover:shadow-2xl transition-all group">
            <div className="p-3 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl text-white w-fit mb-6 group-hover:scale-110 transition-transform">
              <FaExclamationTriangle size={28} />
            </div>
            <h3 className="text-xl font-black text-sky-900 mb-3">Early Dropout Risk Detection</h3>
            <p className="text-sky-600 font-medium">The system automatically identifies students with low attendance or poor academic performance and flags them as high-risk.</p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-sky-200 p-8 hover:shadow-2xl transition-all group">
            <div className="p-3 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-xl text-white w-fit mb-6 group-hover:scale-110 transition-transform">
              <FaRobot size={28} />
            </div>
            <h3 className="text-xl font-black text-sky-900 mb-3">AI-Based Intervention Recommendation</h3>
            <p className="text-sky-600 font-medium mb-4">The platform generates intervention suggestions for teachers:</p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm font-semibold text-sky-700">
                <FaCheckCircle className="text-emerald-500 text-xs" />
                Schedule mentoring sessions
              </li>
              <li className="flex items-center gap-2 text-sm font-semibold text-sky-700">
                <FaCheckCircle className="text-emerald-500 text-xs" />
                Inform parents
              </li>
              <li className="flex items-center gap-2 text-sm font-semibold text-sky-700">
                <FaCheckCircle className="text-emerald-500 text-xs" />
                Provide additional academic support
              </li>
            </ul>
          </div>

          {/* Feature 4 */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-sky-200 p-8 hover:shadow-2xl transition-all group">
            <div className="p-3 bg-gradient-to-br from-emerald-400 to-green-500 rounded-xl text-white w-fit mb-6 group-hover:scale-110 transition-transform">
              <FaUserGraduate size={28} />
            </div>
            <h3 className="text-xl font-black text-sky-900 mb-3">Student Performance Dashboard</h3>
            <p className="text-sky-600 font-medium">Students can view their own academic progress including attendance percentage, internal marks, assignment scores, and engagement indicators.</p>
          </div>

          {/* Feature 5 */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-sky-200 p-8 hover:shadow-2xl transition-all group">
            <div className="p-3 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-xl text-white w-fit mb-6 group-hover:scale-110 transition-transform">
              <FaChalkboardTeacher size={28} />
            </div>
            <h3 className="text-xl font-black text-sky-900 mb-3">Interactive Data Visualization</h3>
            <p className="text-sky-600 font-medium">The dashboard provides visual insights through charts and graphs, helping educators quickly understand student performance trends.</p>
          </div>

          {/* Feature 6 */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-sky-200 p-8 hover:shadow-2xl transition-all group">
            <div className="p-3 bg-gradient-to-br from-rose-400 to-pink-500 rounded-xl text-white w-fit mb-6 group-hover:scale-110 transition-transform">
              <FaShieldAlt size={28} />
            </div>
            <h3 className="text-xl font-black text-sky-900 mb-3">Real-time Monitoring</h3>
            <p className="text-sky-600 font-medium">Track student progress in real-time with instant updates and alerts for immediate intervention when needed.</p>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-sky-900 mb-4">How It Works</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-5 gap-4">
            {[
              { step: 1, text: "Teachers upload student data", icon: <FaUsers /> },
              { step: 2, text: "System analyzes performance", icon: <FaChartLine /> },
              { step: 3, text: "AI identifies at-risk students", icon: <FaExclamationTriangle /> },
              { step: 4, text: "Generates recommendations", icon: <FaRobot /> },
              { step: 5, text: "Teachers take action", icon: <FaCheckCircle /> }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl text-white text-2xl font-black flex items-center justify-center mx-auto mb-4 shadow-lg">
                    {item.step}
                  </div>
                  {i < 4 && (
                    <div className="hidden md:block absolute top-8 left-[60%] w-full h-0.5 bg-gradient-to-r from-sky-300 to-blue-300"></div>
                  )}
                </div>
                <div className="mt-4 p-4 bg-white/80 rounded-xl border border-sky-200">
                  <div className="text-sky-600 text-xl mb-2">{item.icon}</div>
                  <p className="font-bold text-sky-900 text-sm">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About Section - Updated without stats */}
      <div id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-24">
        <div className="bg-gradient-to-br from-sky-600 to-blue-700 rounded-3xl shadow-2xl p-12 text-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-black mb-8 text-center">About Us</h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed text-center">
              EduAnalytics is an innovative platform designed to transform education through data-driven insights. Our mission is to help educators identify at-risk students early and provide timely interventions.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-white/90 text-lg leading-relaxed">
                  To create a world where every student has the opportunity to succeed through early intervention and personalized support.
                </p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-white/90 text-lg leading-relaxed">
                  To empower every educator with the tools they need to ensure no student is left behind, using cutting-edge AI and learning analytics.
                </p>
              </div>
            </div>

            <div className="mt-12 flex justify-center gap-8">
              <div className="text-center">
                <FaCheckCircle className="text-white text-3xl mx-auto mb-3" />
                <p className="font-bold">Founded by educators</p>
              </div>
              <div className="text-center">
                <FaCheckCircle className="text-white text-3xl mx-auto mb-3" />
                <p className="font-bold">AI-powered insights</p>
              </div>
              <div className="text-center">
                <FaCheckCircle className="text-white text-3xl mx-auto mb-3" />
                <p className="font-bold">95% accuracy</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Impact Section */}
      <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-sky-600 to-blue-700 rounded-3xl shadow-2xl p-12 text-white">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-black mb-6">Impact</h2>
              <p className="text-xl text-white/90 mb-8">This system helps educational institutions:</p>
              <ul className="space-y-4">
                {[
                  "Detect potential dropouts early",
                  "Improve student engagement",
                  "Provide timely academic support",
                  "Enhance overall student success rates"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-lg">
                    <FaCheckCircle className="text-white text-xl" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="grid grid-cols-2 gap-6 text-center">
                <div>
                  <div className="text-4xl font-black">30%</div>
                  <div className="text-sm text-white/80">Dropout Reduction</div>
                </div>
                <div>
                  <div className="text-4xl font-black">85%</div>
                  <div className="text-sm text-white/80">Engagement Increase</div>
                </div>
                <div>
                  <div className="text-4xl font-black">40%</div>
                  <div className="text-sm text-white/80">Faster Intervention</div>
                </div>
                <div>
                  <div className="text-4xl font-black">95%</div>
                  <div className="text-sm text-white/80">Teacher Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-sky-200 p-12">
          <h2 className="text-4xl font-black text-sky-900 mb-4">Start Monitoring Student Success</h2>
          <p className="text-xl text-sky-600 mb-8 max-w-2xl mx-auto">
            Empower educators with insights to detect and prevent student dropouts early.
          </p>
          <button 
            onClick={() => navigate("/signup")}
            className="px-10 py-5 bg-gradient-to-r from-sky-600 to-blue-600 text-white font-bold rounded-xl hover:from-sky-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl text-lg inline-flex items-center gap-2"
          >
            Start Using the Dashboard
            <FaArrowRight />
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white/90 backdrop-blur-sm border-t border-sky-200 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl text-white">
                  <FaChartLine size={24} />
                </div>
                <span className="text-xl font-black text-sky-900">EduAnalytics</span>
              </div>
              <p className="text-sky-600 font-medium mb-4">
                Learning Analytics Dashboard for Early Dropout Prediction
              </p>
              <p className="text-sm text-sky-500">
                Built for educational innovation and student success
              </p>
            </div>
            <div>
              <h4 className="font-black text-sky-900 mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <button 
                    onClick={scrollToFeatures}
                    className="text-sky-600 hover:text-sky-900 font-medium transition-all hover:translate-x-1"
                  >
                    Features
                  </button>
                </li>
                <li>
                  <button 
                    onClick={scrollToAbout}
                    className="text-sky-600 hover:text-sky-900 font-medium transition-all hover:translate-x-1"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button className="text-sky-600 hover:text-sky-900 font-medium transition-all hover:translate-x-1">
                    Contact
                  </button>
                </li>
                <li>
                  <button className="text-sky-600 hover:text-sky-900 font-medium transition-all hover:translate-x-1">
                    Privacy
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-sky-900 mb-4">Connect</h4>
              <div className="flex gap-3">
                <button className="p-2 bg-sky-100 rounded-lg text-sky-600 hover:bg-sky-200 transition-colors hover:scale-110 transform">
                  <FaTwitter size={20} />
                </button>
                <button className="p-2 bg-sky-100 rounded-lg text-sky-600 hover:bg-sky-200 transition-colors hover:scale-110 transform">
                  <FaLinkedin size={20} />
                </button>
                <button className="p-2 bg-sky-100 rounded-lg text-sky-600 hover:bg-sky-200 transition-colors hover:scale-110 transform">
                  <FaGithub size={20} />
                </button>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-sky-200 text-center text-sm text-sky-500">
            © 2026 EduAnalytics. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Landing