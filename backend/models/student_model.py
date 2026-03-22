def create_student(data):
    return {
        "name": data.get("name"),
        "register_no": data.get("register_no"),
        "class": data.get("class"),
        "parent_phone": data.get("parent_phone")
    }