from flask import Flask, request, jsonify
from flask_cors import CORS 
import pandas as pd
import joblib
import numpy as np
import shap
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)

CORS(app) 

INTERNAL_API_KEY = os.getenv("INTERNAL_API_KEY")

MODEL_PATH = 'models/model.pkl'
ENCODER_PATH = 'models/label_encoders.pkl'
FEATURES_PATH = 'models/features.pkl'

COLUMN_ALIASES = {
    'Salary': 'MonthlyIncome',
    'Income': 'MonthlyIncome',
    'Role': 'JobRole',
    'Position': 'JobRole',
    'Dept': 'Department',
    'Distance': 'DistanceFromHome',
    'Tenure': 'YearsAtCompany',
    'WorkLife': 'WorkLifeBalance',
    'ID': 'EmployeeNumber',
    'EmpID': 'EmployeeNumber'
}

print("⏳ Loading AI Engine...")
try:
    if os.path.exists(MODEL_PATH):
        model = joblib.load(MODEL_PATH)
        encoders = joblib.load(ENCODER_PATH)
        feature_names = joblib.load(FEATURES_PATH)
        print("⚙️  Initializing SHAP Explainer...")
        explainer = shap.TreeExplainer(model)
        print("✅ AI Engine Loaded & Secured.")
    else:
        print("❌ CRITICAL: Model files not found. Run train_model.ipynb first.")
        model = None
except Exception as e:
    print(f"❌ Error loading files: {e}")
    model = None

@app.before_request
def check_api_key():
    if request.endpoint == 'home': return
    
    key = request.headers.get('X-Internal-Secret')
    if key != INTERNAL_API_KEY:
        return jsonify({'error': 'Unauthorized: Invalid Internal Key'}), 401

@app.route('/', methods=['GET'])
def home():
    return "AI Engine is Running (Secured Mode)."

@app.route('/predict', methods=['POST'])
def predict():
    if not model:
        return jsonify({'error': 'Model not loaded'}), 500

    try:
        data = request.get_json()
        
        if isinstance(data, dict): data = [data]
        
        input_df = pd.DataFrame(data)

        
        input_df.rename(columns=COLUMN_ALIASES, inplace=True)

        for col, le in encoders.items():
            if col in input_df.columns:
                input_df[col] = input_df[col].map(
                    lambda x: le.transform([x])[0] if x in le.classes_ else 0
                )

        input_df = input_df.reindex(columns=feature_names, fill_value=0)

        predictions = model.predict(input_df)
        probabilities = model.predict_proba(input_df)[:, 1]

        shap_values = explainer.shap_values(input_df, check_additivity=False)
        
        if isinstance(shap_values, list):
            class1_shap = shap_values[1]
        elif len(shap_values.shape) == 3:
            class1_shap = shap_values[:, :, 1]
        else:
            class1_shap = shap_values

        results = []
        for i in range(len(input_df)):
            row_shap = class1_shap[i]
            key_drivers = []
            
            for j, col_name in enumerate(feature_names):
                impact = row_shap[j]
                if isinstance(impact, (np.ndarray, list)): impact = impact[0]
                
                if abs(impact) > 0.01: 
                    key_drivers.append({
                        "feature": col_name,
                        "impact": float(impact),
                        "description": "Increases Risk" if impact > 0 else "Decreases Risk"
                    })
            
            key_drivers.sort(key=lambda x: abs(x['impact']), reverse=True)

            results.append({
                "EmployeeID": data[i].get("EmployeeNumber", f"Row_{i}"), 
                "Attrition": "Yes" if predictions[i] == 1 else "No",
                "RiskScore": float(probabilities[i]),
                "KeyFactors": key_drivers[:3]
            })

        return jsonify(results)

    except Exception as e:
        print(f"❌ Error: {e}")
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True, port=5001)