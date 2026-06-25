def calculate_risk(data):

    risk_score = 0

    if data.get("night"):
        risk_score += 15

    if data.get("isolated"):
        risk_score += 20

    if data.get("running"):
        risk_score += 15

    if data.get("voice"):
        risk_score += 30

    if data.get("impact"):
        risk_score += 10

    if data.get("offline"):
        risk_score += 20

    if risk_score > 100:
        risk_score = 100

    if risk_score <= 30:
        status = "SAFE"

    elif risk_score <= 70:
        status = "WARNING"

    else:
        status = "EMERGENCY"

    return {
        "risk_score": risk_score,
        "status": status
    }