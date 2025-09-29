from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import os

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.abspath(os.path.dirname(__file__))

MODEL_PATH = os.path.join(BASE_DIR, '../joblib_train/random_forest_model.pkl')
SCALER_PATH = os.path.join(BASE_DIR, '../joblib_train/scaler.pkl')

# Load model dan scaler sekali di awal
model = joblib.load(MODEL_PATH)
scaler = joblib.load(SCALER_PATH)

expected_feature_order = [
    "SocioeconomicStatus",
    "EducationLevel",
    "BMI",
    "Smoking",
    "PhysicalActivity",
    "FamilyHistoryKidneyDisease",
    "FamilyHistoryHypertension",
    "UrinaryTractInfections",
    "SystolicBP",
    "DiastolicBP",
    "FastingBloodSugar",
    "HbA1c",
    "SerumCreatinine",
    "BUNLevels",
    "GFR",
    "ProteinInUrine",
    "SerumElectrolytesSodium",
    "SerumElectrolytesPotassium",
    "HemoglobinLevels",
    "CholesterolTotal",
    "CholesterolHDL",
    "Diuretics",
    "Edema",
    "NauseaVomiting",
    "MuscleCramps",
    "Itching"
]


@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.json['features']
        print("Received features:", data)

        input_data = [data[feature] for feature in expected_feature_order]
        input_array = np.array(input_data).reshape(1, -1)

        input_scaled = scaler.transform(input_array)
        prediction = model.predict(input_scaled)[0]
        prediction_proba = model.predict_proba(input_scaled)[0]

        confidence = round(float(max(prediction_proba)) * 100, 2)

        return jsonify({
            'prediction': int(prediction),
            'confidence': confidence  # percent
        })
    except Exception as e:
        print("Error during prediction:", str(e))
        return jsonify({'error': str(e)}), 500



@app.route('/', methods=['GET'])
def home():
    return "Chronic Kidney Disease Prediction API is running!"

if __name__ == '__main__':
    app.run(debug=True)
