from flask import Blueprint, jsonify
from config import students_collection, attendance_collection, marks_collection, assignments_collection
from ai.risk_engine import predict_risk

risk_routes = Blueprint("risk_routes", __name__)


@risk_routes.route("/risk/<class_name>")
def get_risk(class_name):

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

        results = []

        for s in students:

            reg = s["register_no"]

            # Attendance
            attendance = list(
                attendance_collection.find(
                    {"register_no":reg},
                    {"_id":0}
                )
            )

            total_days = len(attendance)
            present_days = len([a for a in attendance if a["status"]=="Present"])

            attendance_percentage = 0

            if total_days > 0:
                attendance_percentage = (present_days/total_days)*100


            # Internal marks
            mark = marks_collection.find_one({"register_no":reg})

            internal_avg = mark["average"] if mark else 0


            # Assignment marks
            assign = assignments_collection.find_one({"register_no":reg})

            assignment_avg = assign["average"] if assign else 0


            # RULE BASED PREDICTION
            result = predict_risk(
                attendance_percentage,
                internal_avg,
                assignment_avg
            )


            results.append({

                "name": s["name"],
                "register_no": reg,
                "attendance": round(attendance_percentage,1),
                "internal": internal_avg,
                "assignment": assignment_avg,
                "risk": result["risk"],
                "reason": result["reason"]

            })

        return jsonify(results)

    except Exception as e:

        print("Risk Error:",e)
        return jsonify([])