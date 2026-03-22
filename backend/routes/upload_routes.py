from flask import Blueprint, request, jsonify
import pandas as pd
from config import students_collection

upload_routes = Blueprint("upload_routes", __name__)

@upload_routes.route("/upload-students", methods=["POST"])
def upload_students():

    teacher = request.form.get("teacher")

    file = request.files["file"]

    df = pd.read_excel(file, dtype=str)

    df = df.dropna(how="all")
    df = df.fillna("")

    # clean column names
    df.columns = df.columns.str.lower().str.strip()

    students = []

    for _, row in df.iterrows():

        student = {
            "register_no": row.get("register_no","").strip(),
            "name": row.get("name","").strip(),
            "dept": row.get("dept", row.get("department","")).strip().upper(),
            "year": row.get("year","").strip(),
            "parent_phone": row.get("parent_phone","").strip(),
            "teacher": teacher   # IMPORTANT
        }

        students.append(student)

        students_collection.update_one(
            {"register_no": student["register_no"]},
            {"$set": student},
            upsert=True
        )

    print("Total students uploaded:", len(students))

    return jsonify({
        "message": "Students uploaded successfully",
        "total_uploaded": len(students)
    })