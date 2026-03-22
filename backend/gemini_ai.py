def generate_intervention(attendance, marks):

    reasons = []
    actions = []

    if attendance < 60:
        reasons.append("Attendance critically low")
        actions.append("Inform parents immediately")
        actions.append("Conduct counseling session")

    elif attendance < 75:
        reasons.append("Attendance below average")
        actions.append("Monitor attendance closely")

    if marks < 50:
        reasons.append("Internal marks very low")
        actions.append("Provide remedial coaching")

    elif marks < 60:
        reasons.append("Marks need improvement")
        actions.append("Give extra practice assignments")

    if not reasons:
        reasons.append("Student performing well")
        actions.append("Maintain current performance")

    result = f"""
AI Dropout Prediction

Reasons:
{chr(10).join(['• '+r for r in reasons])}

Recommended Actions:
{chr(10).join(['• '+a for a in actions])}
"""

    return result