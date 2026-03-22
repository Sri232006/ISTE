# Flask modules import
from flask import Blueprint, request, jsonify
from config import users_collection, students_collection

from flask_jwt_extended import create_access_token

auth_routes = Blueprint("auth_routes", __name__)


# -----------------------------
# Teacher / Student Login API
# -----------------------------
@auth_routes.route("/login", methods=["POST"])
def login():

    data = request.json

    username = data.get("username")
    password = data.get("password")
    role = data.get("role")

    # -------------------------
    # TEACHER LOGIN
    # -------------------------
    if role == "teacher":

        user = users_collection.find_one({
            "username": username,
            "password": password,
            "role": "teacher"
        })

        if user:

            token = create_access_token(identity=username)

            return jsonify({
                "message": "Login success",
                "role": "teacher",
                "token": token
            })


    # -------------------------
    # STUDENT LOGIN
    # -------------------------
    if role == "student":

        student = students_collection.find_one({
            "register_no": username
        })

        if not student:
            return jsonify({
                "message": "Your register number not found"
            }), 404

        token = create_access_token(identity=username)

        return jsonify({
            "message": "Login success",
            "role": "student",
            "register_no": username,
            "token": token
        })


    return jsonify({
        "message": "Invalid credentials"
    }), 401


# -----------------------------
# TEACHER SIGNUP API
# -----------------------------
@auth_routes.route("/signup", methods=["POST", "OPTIONS"])
def signup():

    if request.method == "OPTIONS":
        return jsonify({"message": "ok"}), 200

    data = request.json

    username = data.get("username")
    password = data.get("password")

    existing_user = users_collection.find_one({"username": username})

    if existing_user:
        return jsonify({
            "message": "Username already exists"
        }), 400

    users_collection.insert_one({
        "username": username,
        "password": password,
        "role": "teacher"
    })

    return jsonify({
        "message": "Signup success"
    })