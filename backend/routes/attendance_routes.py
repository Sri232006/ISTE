from flask import Blueprint, request, jsonify
from config import attendance_collection, students_collection
from datetime import datetime

attendance_routes = Blueprint("attendance_routes", __name__)

# ---------------------------------------
# LOAD STUDENTS
# ---------------------------------------
@attendance_routes.route("/attendance/students/<class_name>", methods=["GET"])
def get_students(class_name):

    try:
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

        students = list(
            students_collection.find(
                {"year": year, "dept": dept},
                {"_id": 0}
            )
        )

        return jsonify(students)

    except Exception as e:
        print(e)
        return jsonify([])


# ---------------------------------------
# SAVE ATTENDANCE (NO DUPLICATES 🔥)
# ---------------------------------------
@attendance_routes.route("/mark-attendance", methods=["POST"])
def mark_attendance():

    data = request.json

    reg_no = data.get("register_no")
    date = data.get("date")

    # ✅ check duplicate
    existing = attendance_collection.find_one({
        "register_no": reg_no,
        "date": date
    })

    if existing:
        # update instead of insert
        attendance_collection.update_one(
            {"_id": existing["_id"]},
            {"$set": data}
        )
    else:
        attendance_collection.insert_one(data)

    return jsonify({"message": "Attendance saved"})


# ---------------------------------------
# ATTENDANCE HISTORY
# ---------------------------------------
@attendance_routes.route("/attendance/history", methods=["POST"])
def attendance_history():

    data = request.json

    class_name = data["class"]
    date = data["date"]

    records = list(
        attendance_collection.find(
            {"class": class_name, "date": date},
            {"_id": 0}
        )
    )

    return jsonify(records)


# ---------------------------------------
# ATTENDANCE PERCENTAGE (FIXED 💯)
# ---------------------------------------
@attendance_routes.route("/attendance/percentage", methods=["POST"])
def attendance_percentage():

    try:

        data = request.json

        register_no = data["register_no"]
        class_name = data["class"]
        selected_date = data["date"]

        end = datetime.strptime(selected_date, "%Y-%m-%d")
        start = datetime(end.year, 1, 1)

        calendar_days = (end - start).days + 1

        # -----------------------------------
        # CLASS RECORDS → WORKING DAYS
        # -----------------------------------
        class_records = list(
            attendance_collection.find(
                {"class": class_name},
                {"_id": 0}
            )
        )

        # ✅ UNIQUE WORKING DAYS ONLY
        working_dates = list(set([r["date"] for r in class_records]))
        working_days = len(working_dates)

        holidays = calendar_days - working_days

        # -----------------------------------
        # STUDENT RECORDS
        # -----------------------------------
        student_records = list(
            attendance_collection.find(
                {"register_no": register_no},
                {"_id": 0}
            )
        )

        # ✅ UNIQUE PRESENT DAYS ONLY
        present_dates = list(set([
            r["date"] for r in student_records if r["status"] == "Present"
        ]))

        present_days = len(present_dates)

        # -----------------------------------
        # PERCENTAGE
        # -----------------------------------
        percentage = 0

        if working_days > 0:
            percentage = (present_days / working_days) * 100

        # ✅ NEVER EXCEED 100
        percentage = min(percentage, 100)

        return jsonify({
            "calendar_days": calendar_days,
            "holidays": holidays,
            "working_days": working_days,
            "percentage": round(percentage, 1)
        })

    except Exception as e:

        print(e)

        return jsonify({
            "calendar_days": 0,
            "holidays": 0,
            "working_days": 0,
            "percentage": 0
        })