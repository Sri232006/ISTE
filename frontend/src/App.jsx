import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProtectedRoute from "./components/ProtectedRoute";
import TeacherDashboard from "./pages/TeacherDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import ParentDashboard from "./pages/ParentDashboard";

function App() {
  return (

    <Router>

      <Routes>

        <Route path="/" element={<Landing />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route 
 path="/teacher-dashboard" 
 element={
   <ProtectedRoute>
      <TeacherDashboard />
   </ProtectedRoute>
 }
/>

        <Route path="/student-dashboard" element={<StudentDashboard />} />

        <Route path="/parent-dashboard" element={<ParentDashboard />} />

      </Routes>

    </Router>

  );
}

export default App;