from flask import Blueprint, request, jsonify
from config import students_collection, attendance_collection, marks_collection, assignments_collection
from gemini_ai import generate_intervention

teacher_routes = Blueprint("teacher_routes", __name__)

# ---------------------------------------
# ADD STUDENT
# ---------------------------------------
@teacher_routes.route("/add-student", methods=["POST"])
def add_student():

    data = request.json

    students_collection.insert_one({
        "name": data["name"],
        "register_no": data["register_no"],
        "class": data["class"],
        "parent_phone": data["parent_phone"],
        "teacher": data["teacher"]   # NEW (teacher username save)
    })

    return jsonify({"message":"Student added successfully"})


# ---------------------------------------
# GET STUDENTS BY CLASS + TEACHER
# ---------------------------------------
@teacher_routes.route("/students/<class_name>/<teacher>", methods=["GET"])
def get_students(class_name, teacher):

    students = list(
        students_collection.find(
            {"teacher":teacher},
            {"_id":0}
        )
    )

    return jsonify(students)


# ---------------------------------------
# SEARCH STUDENT BY REGISTER NUMBER
# ---------------------------------------
from flask_jwt_extended import jwt_required, get_jwt_identity

@teacher_routes.route("/student/<reg_no>", methods=["GET"])
@jwt_required()
def search_student(reg_no):

    teacher = get_jwt_identity()

    student = students_collection.find_one(
        {
            "register_no": reg_no,
            "teacher": teacher
        },
        {"_id":0}
    )

    if student:
        return jsonify(student)

    return jsonify({"message":"Student not found"})
# ---------------------------------------
# MARK ATTENDANCE
# ---------------------------------------
@teacher_routes.route("/mark-attendance", methods=["POST"])
def mark_attendance():

    data = request.json

    attendance_collection.insert_one(data)

    return jsonify({"message":"Attendance saved"})


# ---------------------------------------
# ADD INTERNAL MARKS
# ---------------------------------------
@teacher_routes.route("/add-marks", methods=["POST"])
def add_marks():

    data = request.json

    marks_collection.insert_one(data)

    return jsonify({"message":"Marks saved"})


# ---------------------------------------
# CREATE ASSIGNMENT
# ---------------------------------------
@teacher_routes.route("/create-assignment", methods=["POST"])
def create_assignment():

    data = request.json

    assignments_collection.insert_one(data)

    return jsonify({"message":"Assignment created"})


# ---------------------------------------
# AI RISK ANALYSIS
# ---------------------------------------
@teacher_routes.route("/risk-analysis/<class_name>/<teacher>", methods=["GET"])
def risk_analysis(class_name, teacher):

    students = list(
        students_collection.find({"class":class_name, "teacher":teacher})
    )

    result = []

    for s in students:

        attendance = s.get("attendance",0)
        marks = s.get("marks",0)

        risk = "Low"

        if attendance < 60:
            risk = "High"

        elif marks < 50:
            risk = "Medium"

        result.append({
            "name": s["name"],
            "register_no": s["register_no"],
            "attendance": attendance,
            "marks": marks,
            "risk": risk
        })

    return jsonify(result)


# ---------------------------------------
# AI INTERVENTION
# ---------------------------------------
@teacher_routes.route("/ai-intervention/<reg_no>")
def ai_intervention(reg_no):

    student = students_collection.find_one({"register_no": reg_no})

    if not student:
        return jsonify({"message": "Student not found"})

    records = list(attendance_collection.find({"register_no": reg_no}))

    total = len(records)
    present = len([r for r in records if r["status"] == "Present"])

    attendance = 0
    if total > 0:
        attendance = (present / total) * 100

    mark = marks_collection.find_one({"register_no": reg_no})
    marks = mark.get("average", 0) if mark else 0

    ai_text = generate_intervention(attendance, marks)

    #  LOGIC
    if attendance < 60 or marks < 50:
        risk = "High Risk"

    elif attendance < 75 or marks < 60:
        risk = "Medium Risk"

    else:
        risk = "Low Risk"

    return jsonify({
        "student": student.get("name") or student.get("student_name"),
        "attendance": round(attendance, 1),
        "marks": marks,
        "risk": risk,
        "ai_advice": ai_text
    })