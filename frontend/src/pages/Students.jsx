import { useState } from "react";
import { 
  FaDownload, 
  FaUpload, 
  FaSearch, 
  FaUsers, 
  FaUserGraduate,
  FaExclamationTriangle,
  FaFileExcel,
  FaFilter,
  FaArrowLeft,
  FaArrowRight
} from "react-icons/fa";

function Students() {
  const [className, setClassName] = useState("");
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [student, setStudent] = useState(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* LOAD STUDENTS - Updated version */
  const loadStudents = async () => {
    const teacher = localStorage.getItem("teacher");

    if (!className.trim()) {
      alert("Please enter a class name");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `http://127.0.0.1:5000/students/${className}/${teacher}`
      );

      const data = await res.json();
      setStudents(data);

    } catch (err) {
      console.error(err);
      setError("Error loading students");
    } finally {
      setLoading(false);
    }
  };

  /* SEARCH STUDENT */
  const searchStudent = async () => {

    if (!search.trim()) {
      alert("Please enter a register number");
      return;
    }

    try {

      const url = `http://127.0.0.1:5000/student/${search.trim()}`;
      const token = localStorage.getItem("token")

      const response = await fetch(url,{
       headers:{
         Authorization:`Bearer ${token}`
        }
      })
      const data = await response.json();

      if (data.message === "Student not found") {
        alert("Student not found");
        setStudent(null);
      } else {
        setStudent(data);
      }

    } catch (err) {

      console.error("Error searching student:", err);
      alert(`Error searching student: ${err.message}`);
      setStudent(null);

    }

  };

  /* UPLOAD EXCEL */
  const uploadStudents = async () => {

    if (!file) {
      alert("Please select an Excel file");
      return;
    }

    const formData = new FormData();

    const teacher = localStorage.getItem("teacher");

    formData.append("file", file);
    formData.append("teacher", teacher);

    try {

      const response = await fetch("http://127.0.0.1:5000/upload-students", {
        method: "POST",
        body: formData
      });

      if (response.ok) {

        alert("Students uploaded successfully!");
        setFile(null);

        const fileInput = document.querySelector('input[type="file"]');
        if (fileInput) fileInput.value = "";

      } else {

        const error = await response.text();
        alert(`Upload failed: ${error}`);

      }

    } catch (err) {

      console.error("Error uploading:", err);
      alert(`Error uploading file: ${err.message}`);

    }

  };

  const getRiskBadge = (risk) => {
    switch(risk) {
      case "High Risk":
        return <span className="bg-rose-100 text-rose-700 px-3 py-1 rounded-full text-xs font-bold">🔴 High Risk</span>;
      case "Warning":
        return <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-bold">🟡 Warning</span>;
      default:
        return <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">🟢 Safe</span>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100 p-8 font-['Inter', 'system-ui', 'sans-serif']">

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-5xl font-black bg-gradient-to-r from-sky-800 via-blue-800 to-indigo-800 bg-clip-text text-transparent tracking-tight">
          Student Management
        </h1>
        <p className="text-sky-700/70 text-lg font-light mt-2">Manage and monitor student records efficiently</p>
      </div>

      {/* Template Download */}
      <div className="mb-8">
        <a
          href="/students_template.xlsx"
          download
          className="inline-flex items-center space-x-2 bg-gradient-to-r from-sky-500 to-blue-500 hover:from-sky-600 hover:to-blue-600 text-white px-6 py-3 rounded-xl shadow-lg shadow-sky-200/50 transition-all duration-300 transform hover:scale-105"
        >
          <FaDownload className="text-lg" />
          <span className="font-semibold">Download Excel Template</span>
        </a>
      </div>

      {/* Upload and Search Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        
        {/* Upload Card */}
        <div className="group bg-white/30 backdrop-blur-xl rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/50 hover:border-white/80">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-gradient-to-br from-sky-400 to-blue-500 rounded-2xl text-white shadow-lg shadow-sky-200/50">
              <FaUpload size={24} />
            </div>
            <h2 className="text-2xl font-bold text-sky-900">Upload Students</h2>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <input
                type="file"
                accept=".xlsx, .xls"
                className="w-full p-4 bg-white/50 backdrop-blur-sm border-2 border-white/50 rounded-xl text-sky-900 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-gradient-to-r file:from-sky-500 file:to-blue-500 file:text-white hover:file:from-sky-600 hover:file:to-blue-600 cursor-pointer transition-all"
                onChange={(e) => setFile(e.target.files[0])}
              />
            </div>

            <button
              onClick={uploadStudents}
              className="w-full bg-gradient-to-r from-sky-500 to-blue-500 hover:from-sky-600 hover:to-blue-600 text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-[1.02] shadow-lg"
            >
              <span className="flex items-center justify-center space-x-2">
                <FaUpload />
                <span>Upload File</span>
              </span>
            </button>

            {file && (
              <div className="mt-4 p-3 bg-emerald-100/80 backdrop-blur-sm rounded-xl border border-emerald-200">
                <p className="text-emerald-700 font-medium flex items-center space-x-2">
                  <FaFileExcel className="text-lg" />
                  <span>Selected: {file.name}</span>
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Search Card */}
        <div className="group bg-white/30 backdrop-blur-xl rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/50 hover:border-white/80">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-gradient-to-br from-emerald-400 to-green-500 rounded-2xl text-white shadow-lg shadow-emerald-200/50">
              <FaSearch size={24} />
            </div>
            <h2 className="text-2xl font-bold text-sky-900">Search Student</h2>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-sky-400" />
              <input
                type="text"
                placeholder="Enter Register Number"
                className="w-full p-4 pl-12 bg-white/50 backdrop-blur-sm border-2 border-white/50 rounded-xl text-sky-900 placeholder-sky-400 focus:outline-none focus:border-sky-400 transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && searchStudent()}
              />
            </div>

            <button
              onClick={searchStudent}
              className="w-full bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-[1.02] shadow-lg"
            >
              <span className="flex items-center justify-center space-x-2">
                <FaSearch />
                <span>Search</span>
              </span>
            </button>

            {student && (
              <div className="mt-6 p-6 bg-white/40 backdrop-blur-sm rounded-2xl border border-white/60 animate-fadeIn">
                <h3 className="text-xl font-bold text-sky-900 mb-4 flex items-center space-x-2">
                  <FaUserGraduate className="text-sky-500" />
                  <span>Student Details</span>
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 md:col-span-1">
                    <p className="text-sm text-sky-600">Name</p>
                    <p className="font-bold text-sky-900 text-lg">{student.name}</p>
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <p className="text-sm text-sky-600">Register No</p>
                    <p className="font-bold text-sky-900 text-lg">{student.register_no}</p>
                  </div>
                  <div>
                    <p className="text-sm text-sky-600">Department</p>
                    <p className="font-semibold text-sky-800">{student.dept}</p>
                  </div>
                  <div>
                    <p className="text-sm text-sky-600">Year</p>
                    <p className="font-semibold text-sky-800">{student.year}</p>
                  </div>
                </div>

                <hr className="my-4 border-white/60" />

                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-3 bg-sky-100/50 rounded-xl">
                    <p className="text-sm text-sky-600">Attendance</p>
                    <p className="text-2xl font-bold text-sky-900">{student.attendance}%</p>
                  </div>
                  <div className="text-center p-3 bg-indigo-100/50 rounded-xl">
                    <p className="text-sm text-indigo-600">Internal</p>
                    <p className="text-2xl font-bold text-indigo-900">{student.internal}</p>
                  </div>
                  <div className="text-center p-3 bg-purple-100/50 rounded-xl">
                    <p className="text-sm text-purple-600">Assignment</p>
                    <p className="text-2xl font-bold text-purple-900">{student.assignment}</p>
                  </div>
                </div>

                <div className="mt-4 p-4 bg-white/40 rounded-xl">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-sky-800">Risk Level:</p>
                    {getRiskBadge(student.risk)}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Class Filter */}
      <div className="bg-white/30 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50 mb-10">
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-3 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-2xl text-white shadow-lg shadow-purple-200/50">
            <FaFilter size={24} />
          </div>
          <h2 className="text-2xl font-bold text-sky-900">Filter by Class</h2>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-grow">
            <FaUsers className="absolute left-4 top-1/2 transform -translate-y-1/2 text-sky-400" />
            <input
              type="text"
              placeholder="Enter Class (e.g., II CSE)"
              className="w-full p-4 pl-12 bg-white/50 backdrop-blur-sm border-2 border-white/50 rounded-xl text-sky-900 placeholder-sky-400 focus:outline-none focus:border-sky-400 transition-all"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && loadStudents()}
            />
          </div>

          <button
            onClick={loadStudents}
            disabled={loading}
            className={`px-8 py-4 rounded-xl font-bold text-white transition-all duration-300 transform hover:scale-[1.02] shadow-lg ${
              loading 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600'
            }`}
          >
            {loading ? (
              <span className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Loading...</span>
              </span>
            ) : (
              <span className="flex items-center space-x-2">
                <FaUsers />
                <span>Load Students</span>
              </span>
            )}
          </button>
        </div>

        {error && (
          <div className="mt-4 p-4 bg-rose-100/80 backdrop-blur-sm border border-rose-200 text-rose-700 rounded-xl flex items-center space-x-2">
            <FaExclamationTriangle className="text-lg" />
            <span className="font-medium">⚠️ {error}</span>
          </div>
        )}
      </div>

      {/* Students Table */}
      <div className="bg-white/30 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl text-white shadow-lg shadow-amber-200/50">
              <FaUsers size={24} />
            </div>
            <h2 className="text-2xl font-bold text-sky-900">Student List</h2>
          </div>
          
          {students.length > 0 && (
            <div className="bg-sky-100/80 backdrop-blur-sm px-4 py-2 rounded-xl">
              <p className="text-sky-700 font-semibold">
                Total: <span className="text-sky-900">{students.length}</span> students
              </p>
            </div>
          )}
        </div>

        <div className="overflow-x-auto rounded-xl">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-sky-400/30 to-blue-400/30 border-b border-white/60">
                <th className="text-left py-4 px-6 text-sm font-bold text-sky-800 uppercase tracking-wider">Name</th>
                <th className="text-left py-4 px-6 text-sm font-bold text-sky-800 uppercase tracking-wider">Register No</th>
                <th className="text-left py-4 px-6 text-sm font-bold text-sky-800 uppercase tracking-wider">Department</th>
                <th className="text-left py-4 px-6 text-sm font-bold text-sky-800 uppercase tracking-wider">Year</th>
              </tr>
            </thead>
            <tbody>
              {students.length > 0 ? (
                students.map((s, i) => (
                  <tr 
                    key={i} 
                    className="border-b border-white/40 hover:bg-white/40 transition-colors duration-300 group"
                  >
                    <td className="py-4 px-6 text-sky-900 font-medium group-hover:font-semibold transition-all">
                      {s.name}
                    </td>
                    <td className="py-4 px-6 text-sky-800 font-mono">
                      {s.register_no}
                    </td>
                    <td className="py-4 px-6">
                      <span className="bg-sky-100/80 text-sky-700 px-3 py-1 rounded-full text-sm">
                        {s.dept}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="bg-indigo-100/80 text-indigo-700 px-3 py-1 rounded-full text-sm">
                        Year {s.year}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center py-12">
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
            <div className="flex justify-between items-center text-sm text-sky-600">
              <div className="flex items-center space-x-2">
                <FaArrowLeft className="text-xs" />
                <span>Showing 1-{students.length} of {students.length}</span>
                <FaArrowRight className="text-xs" />
              </div>
              <div className="bg-white/40 px-4 py-2 rounded-lg">
                <span className="font-semibold text-sky-900">{students.length}</span> records found
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>

    </div>
  );
}

export default Students;