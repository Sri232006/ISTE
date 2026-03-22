from flask import Blueprint, jsonify
from config import students_collection, attendance_collection, marks_collection, assignments_collection

student_routes = Blueprint("student_routes", __name__)


# GET ALL STUDENTS
@student_routes.route("/students")
def get_students():

    try:
        students = list(students_collection.find({}, {"_id": 0}))
        print("Students returned:", len(students))
        return jsonify(students)

    except Exception as e:
        print("Error:", e)
        return jsonify([])


# SEARCH STUDENT + ANALYTICS
@student_routes.route("/student/<regno>")
def search_student(regno):

    try:

        student = students_collection.find_one(
            {"register_no": regno},
            {"_id":0}
        )

        if not student:
            return jsonify({"message":"Student not found"})


        # -------------------
        # Attendance %
        # -------------------
        records = list(
            attendance_collection.find(
                {"register_no":regno},
                {"_id":0}
            )
        )

        total = len(records)
        present = len([r for r in records if r["status"]=="Present"])

        attendance = 0
        if total > 0:
            attendance = (present/total)*100


        # -------------------
        # Internal marks
        # -------------------
        mark = marks_collection.find_one({"register_no":regno})
        internal = mark["average"] if mark else 0


        # -------------------
        # Assignment marks
        # -------------------
        assign = assignments_collection.find_one({"register_no":regno})
        assignment = assign["average"] if assign else 0


        # -------------------
        # Risk detection
        # -------------------
        risk = "Safe"

        if attendance < 75:
            risk = "Warning"

        if attendance < 75 and internal < 50:
            risk = "High Risk"


        return jsonify({

            "name":student["name"],
            "register_no":student["register_no"],
            "dept":student["dept"],
            "year":student["year"],

            "attendance":round(attendance,1),
            "internal":internal,
            "assignment":assignment,
            "risk":risk

        })

    except Exception as e:

        print("Search error:",e)

        return jsonify({
            "message":"Error searching student"
        })