from flask import Blueprint, jsonify
from config import students_collection, attendance_collection, marks_collection, assignments_collection
from datetime import datetime, timedelta
from flask_jwt_extended import jwt_required, get_jwt_identity

teacher_dashboard_routes = Blueprint("teacher_dashboard_routes", __name__)


# ---------------------------------------
# GET CLASSES (ONLY FOR LOGGED TEACHER)
# ---------------------------------------
@teacher_dashboard_routes.route("/teacher/classes")
@jwt_required()
def get_teacher_classes():

    teacher = get_jwt_identity()

    classes = []

    data = students_collection.find({"teacher": teacher})

    year_map = {
        "1": "I",
        "2": "II",
        "3": "III",
        "4": "IV"
    }

    for s in data:

        year = s.get("year")
        dept = s.get("dept")

        if year and dept:

            cls = f"{year_map.get(year)} {dept}"

            if cls not in classes:
                classes.append(cls)

    return jsonify(classes)


# ---------------------------------------
# DASHBOARD DATA
# ---------------------------------------
@teacher_dashboard_routes.route("/teacher/dashboard/<class_name>")
@jwt_required()
def teacher_dashboard(class_name):

    teacher = get_jwt_identity()

    class_name = class_name.strip().upper()

    parts = class_name.split()

    year_map = {
        "I": "1",
        "II": "2",
        "III": "3",
        "IV": "4"
    }

    year = year_map.get(parts[0])
    dept = parts[1]


    # 🔥 FILTER BY TEACHER ALSO
    students = list(
        students_collection.find(
            {
                "year": year,
                "dept": dept,
                "teacher": teacher
            },
            {"_id": 0}
        )
    )

    total_students = len(students)

    attendance_data = [0, 0, 0]
    internal_data = [0, 0, 0]
    assignment_data = [0, 0, 0]

    high_risk = []
    critical_students = []
    engagement_scores = []


    for s in students:

        reg = s["register_no"]

        # ----------------------
        # ATTENDANCE
        # ----------------------
        records = list(
            attendance_collection.find(
                {"register_no": reg},
                {"_id": 0}
            )
        )

        total = len(records)
        present = len([r for r in records if r["status"] == "Present"])

        attendance = 0

        if total > 0:
            attendance = (present / total) * 100


        if attendance < 75:
            attendance_data[0] += 1
        elif attendance < 85:
            attendance_data[1] += 1
        else:
            attendance_data[2] += 1


        # ----------------------
        # INTERNAL MARKS
        # ----------------------
        mark = marks_collection.find_one({"register_no": reg})

        internal = mark["average"] if mark else 0


        if internal < 50:
            internal_data[0] += 1
        elif internal < 75:
            internal_data[1] += 1
        else:
            internal_data[2] += 1


        # ----------------------
        # ASSIGNMENT
        # ----------------------
        assign = assignments_collection.find_one({"register_no": reg})

        assignment = assign["average"] if assign else 0


        if assignment < 50:
            assignment_data[0] += 1
        elif assignment < 75:
            assignment_data[1] += 1
        else:
            assignment_data[2] += 1


        # ----------------------
        # ENGAGEMENT SCORE
        # ----------------------
        score = (attendance * 0.4) + (internal * 0.4) + (assignment * 0.2)

        engagement_scores.append(score)


        # ----------------------
        # RISK DETECTION
        # ----------------------
        if attendance < 75:
            high_risk.append(s["name"])


        if attendance < 75 and internal < 50:

            critical_students.append({
                "name": s["name"],
                "issue": "Low Attendance + Low Marks"
            })


    # ----------------------
    # ATTENDANCE TREND
    # ----------------------
    today = datetime.today()

    trend = []

    for i in range(5):

        day = today - timedelta(days=i)

        records = list(
            attendance_collection.find(
                {"date": day.strftime("%Y-%m-%d")},
                {"_id": 0}
            )
        )

        present = len([r for r in records if r["status"] == "Present"])

        percent = 0

        if total_students > 0:
            percent = (present / total_students) * 100

        trend.append(round(percent, 1))

    trend.reverse()


    return jsonify({

        "students": total_students,
        "attendance": attendance_data,
        "internal": internal_data,
        "assignment": assignment_data,
        "trend": trend,
        "high_risk": high_risk,
        "critical": critical_students,
        "engagement": engagement_scores if engagement_scores else [0]

    })