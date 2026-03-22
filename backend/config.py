from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")

db = client["dropout_system"]

students_collection = db["students"]
attendance_collection = db["attendance"]
marks_collection = db["marks"]
assignments_collection = db["assignments"]
users_collection = db["users"]