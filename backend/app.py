from flask import Flask
from flask_cors import CORS

from flask_jwt_extended import JWTManager
from dotenv import load_dotenv
import os

from routes.student_routes import student_routes
from routes.teacher_routes import teacher_routes
from routes.auth_routes import auth_routes
from routes.attendance_routes import attendance_routes
from routes.upload_routes import upload_routes
from routes.marks_routes import marks_routes
from routes.assignment_routes import assignment_routes
from routes.risk_routes import risk_routes
from routes.teacher_dashboard_routes import teacher_dashboard_routes
from routes.student_dashboard_routes import student_dashboard_routes


# ------------------------------
# LOAD ENV VARIABLES
# ------------------------------
load_dotenv()

app = Flask(__name__)

CORS(app)


# ------------------------------
# JWT CONFIG
# ------------------------------
app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY")

jwt = JWTManager(app)


# ------------------------------
# REGISTER ALL ROUTES
# ------------------------------
app.register_blueprint(student_routes)
app.register_blueprint(teacher_routes)
app.register_blueprint(auth_routes)
app.register_blueprint(attendance_routes)
app.register_blueprint(upload_routes)
app.register_blueprint(marks_routes)
app.register_blueprint(assignment_routes)
app.register_blueprint(risk_routes)
app.register_blueprint(teacher_dashboard_routes)
app.register_blueprint(student_dashboard_routes)


# ------------------------------
# HOME ROUTE
# ------------------------------
@app.route("/")
def home():
    return {"message": "AI Dropout Prevention System API Running"}


# ------------------------------
# RUN APP
# ------------------------------
if __name__ == "__main__":
    app.run(debug=True)