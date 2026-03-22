# 🎓 EduAnalytics

A full-stack web application that helps teachers monitor student performance, detect at-risk students, and provide AI-based intervention to prevent student dropouts.

---

## 🚀 Project Overview

This system analyzes:
- 📊 Attendance
- 📚 Internal Marks
- 📝 Assignment Performance

Based on these, it:
- Identifies high-risk students
- Provides early warnings
- Generates AI-based recommendations

---

## 👨‍🏫 Key Features

### 📊 Teacher Dashboard
- Class-wise analytics
- Total students overview
- High-risk students list
- Engagement score calculation
- Attendance trend visualization
- Internal & assignment performance charts

---

### 📅 Attendance Management
- Mark daily attendance (Present / Absent)
- View attendance history
- Automatic attendance percentage calculation

---

### 🤖 AI Intervention System
- Enter student register number
- System analyzes:
  - Attendance %
  - Internal Marks
- Generates:
  - Risk Level (Low / Medium / High)
  - Reasons
  - Recommended actions
---

## 🔐 Authentication & Security

- JWT-based authentication
- Protected routes (frontend + backend)
- Token stored in localStorage
- Teacher-specific data filtering
- Unauthorized access blocked

---

## 🧠 Risk Prediction Logic

### 🔴 High Risk
- Attendance < 60 OR Marks < 50

### 🟡 Medium Risk
- Attendance < 75 OR Marks < 60

### 🟢 Low Risk
- Good attendance and marks

---

## 🛠️ Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- Recharts (Data Visualization)

### Backend
- Flask (Python)
- MongoDB (Database)
- JWT Authentication

---
### ⚙️ Installation & Setup
## Backend Setup
- cd backend
- pip install -r requirements.txt
- python app.py
## Frontend Setup
- cd frontend
- npm install
- npm run dev

---

### 🔒 Security Notes
- Backend is secured using JWT authentication
- Teachers can access only their assigned students

---

### 👨‍💻 Author
- Name: Srika S
- Project: EduAnalytics 
- Role: Full Stack Developer