def predict_risk(attendance, internal_avg, assignment_avg):

    risk_score = 0

    # Attendance logic
    if attendance < 50:
        risk_score += 2
    elif attendance < 75:
        risk_score += 1

    # Internal marks logic
    if internal_avg < 40:
        risk_score += 2
    elif internal_avg < 60:
        risk_score += 1

    # Assignment marks logic
    if assignment_avg < 40:
        risk_score += 2
    elif assignment_avg < 60:
        risk_score += 1


    # Final classification
    if risk_score >= 4:
        return {
            "risk": "High",
            "reason": "Low attendance and poor academic performance"
        }

    elif risk_score >= 2:
        return {
            "risk": "Medium",
            "reason": "Average attendance and academic performance"
        }

    else:
        return {
            "risk": "Low",
            "reason": "Good attendance and academic performance"
        }