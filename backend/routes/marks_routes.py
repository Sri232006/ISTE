from flask import Blueprint, request, jsonify
from config import students_collection, marks_collection

marks_routes = Blueprint("marks_routes", __name__)

# Load students by class
@marks_routes.route("/marks/students/<class_name>")
def get_students(class_name):

    try:

        class_name = class_name.strip().upper()
        parts = class_name.split()

        year_map = {
            "I":"1",
            "II":"2",
            "III":"3",
            "IV":"4"
        }

        year = year_map.get(parts[0])
        dept = parts[1]

        students = list(
            students_collection.find(
                {"year":year,"dept":dept},
                {"_id":0}
            )
        )

        return jsonify(students)

    except Exception as e:
        print(e)
        return jsonify([])


# Save marks
@marks_routes.route("/save-marks", methods=["POST"])
def save_marks():

    data = request.json

    internal1 = int(data["internal1"])
    internal2 = int(data["internal2"])
    subjects = int(data["subjects"])

    max_marks = subjects * 50

    avg_internal = (internal1 + internal2) / 2
    final_avg = (avg_internal / max_marks) * 100

    record = {
        "student_name":data["student_name"],
        "register_no":data["register_no"],
        "dept":data["dept"],
        "year":data["year"],
        "subjects":subjects,
        "internal1":internal1,
        "internal2":internal2,
        "average":round(final_avg,1)
    }

    marks_collection.update_one(
{"register_no": data["register_no"]},
{"$set": record},
upsert=True
)

    return jsonify({"message":"Marks Saved"})
# Get marks history
@marks_routes.route("/marks/history/<class_name>")
def marks_history(class_name):

    try:

        class_name = class_name.strip().upper()
        parts = class_name.split()

        year_map = {
            "I":"1",
            "II":"2",
            "III":"3",
            "IV":"4"
        }

        year = year_map.get(parts[0])
        dept = parts[1]

        records = list(
            marks_collection.find(
                {
                    "year": year,
                    "dept": dept
                },
                {"_id":0}
            )
        )

        return jsonify(records)

    except Exception as e:

        print(e)
        return jsonify([])