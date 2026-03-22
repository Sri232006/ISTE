from flask import Blueprint, request, jsonify
from config import students_collection, assignments_collection

assignment_routes = Blueprint("assignment_routes", __name__)


# Load students by class
@assignment_routes.route("/assignment/students/<class_name>")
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


# Save assignment marks
@assignment_routes.route("/save-assignment", methods=["POST"])
def save_assignment():

    data = request.json

    assignment1 = int(data["assignment1"])
    assignment2 = int(data["assignment2"])
    subjects = int(data["subjects"])

    max_marks = subjects * 50

    avg_assignment = (assignment1 + assignment2) / 2
    final_avg = (avg_assignment / max_marks) * 100

    record = {
        "student_name":data["student_name"],
        "register_no":data["register_no"],
        "dept":data["dept"],
        "year":data["year"],
        "subjects":subjects,
        "assignment1":assignment1,
        "assignment2":assignment2,
        "average":round(final_avg,1)
    }

    assignments_collection.update_one(
        {"register_no":data["register_no"]},
        {"$set":record},
        upsert=True
    )

    return jsonify({"message":"Assignment Saved"})
# Get assignment history
@assignment_routes.route("/assignment/history/<class_name>")
def assignment_history(class_name):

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
            assignments_collection.find(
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