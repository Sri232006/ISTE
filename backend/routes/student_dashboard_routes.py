from flask import Blueprint, jsonify
from config import students_collection, attendance_collection, marks_collection, assignments_collection

student_dashboard_routes = Blueprint("student_dashboard_routes", __name__)


@student_dashboard_routes.route("/student/dashboard/<reg_no>")
def student_dashboard(reg_no):

    student = students_collection.find_one(
        {"register_no": reg_no},
        {"_id": 0}
    )

    if not student:
        return jsonify({"message":"Student not found"}),404


    # Attendance records
    records = list(
        attendance_collection.find(
            {"register_no": reg_no},
            {"_id":0}
        )
    )

    total_days = len(records)
    present_days = len([r for r in records if r["status"]=="Present"])
    attendance_percent = 0

    if total_days>0:
        attendance_percent = round((present_days/total_days)*100,1)


    # Internal marks
    marks = marks_collection.find_one(
        {"register_no":reg_no},
        {"_id":0}
    )

    # Assignment marks
    assignments = assignments_collection.find_one(
        {"register_no":reg_no},
        {"_id":0}
    )


    internal_avg = marks["average"] if marks else 0
    assignment_avg = assignments["average"] if assignments else 0


    # Engagement score
    engagement = (attendance_percent*0.4) + (internal_avg*0.4) + (assignment_avg*0.2)


    # Risk detection
    risk = "Safe"

    if attendance_percent < 75:
        risk = "Attendance Risk"

    if internal_avg < 50:
        risk = "Marks Risk"

    if attendance_percent < 75 and internal_avg < 50:
        risk = "High Risk"


    return jsonify({

        "student":student,

        "attendance_percent":attendance_percent,
        "attendance_records":records,
        "total_days":total_days,
        "present_days":present_days,

        "internal_marks":marks,
        "assignment_marks":assignments,

        "engagement":round(engagement,1),

        "risk":risk

    })