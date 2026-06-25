from flask import Flask, request, jsonify
from flask_cors import CORS
from risk_engine import calculate_risk
from database import init_db, save_log

app = Flask(__name__)
CORS(app)

init_db()

@app.route("/")
def home():
    return "AI Guard Backend Running"

@app.route("/analyze", methods=["POST"])
def analyze():


    data = request.json

    print("Received:", data)

    result = calculate_risk(data)

    print("Returning:", result)

    save_log(
        result["risk_score"],
        result["status"]
)

    return jsonify(result)


if __name__ == "__main__":
    app.run(debug=True)

