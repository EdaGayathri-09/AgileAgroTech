
import os
import joblib
import pandas as pd

from flask import Blueprint, request, jsonify

# Blueprint
fertilizer_bp = Blueprint("fertilizer", __name__)

# ===============================
# MODEL PATHS
# ===============================
BASE_DIR = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "..")
)

MODEL_PATH = os.path.join(
    BASE_DIR, "models", "fertilizer_model.pkl"
)

ENCODER_PATH = os.path.join(
    BASE_DIR, "models", "fertilizer_encoders.pkl"
)

# ===============================
# FEATURES — same order as training
# ===============================
FEATURES = [
    "Temperature",
    "Humidity",
    "Soil Moisture",
    "Soil Type",
    "Crop Type",
    "Nitrogen",
    "Potassium",
    "Phosphorus"
]

NUMERIC_FEATURES = [
    "Temperature",
    "Humidity",
    "Soil Moisture",
    "Nitrogen",
    "Potassium",
    "Phosphorus"
]

# ===============================
# LOAD MODEL AND ENCODERS
# ===============================
try:
    model = joblib.load(MODEL_PATH)
    encoders = joblib.load(ENCODER_PATH)

    target_encoder = encoders["Fertilizer"]

    print("Fertilizer recommendation model loaded successfully")

except Exception as e:
    print("Error loading fertilizer model:", e)
    model = None
    encoders = {}
    target_encoder = None


# ===============================
# API ROUTE
# ===============================
@fertilizer_bp.route("/predict", methods=["POST"])
def predict_fertilizer():

    if model is None or target_encoder is None:
        return jsonify({
            "error": "Fertilizer model or encoders not loaded"
        }), 500

    # Accept JSON or form-data requests
    data = request.get_json(silent=True)

    if data is None:
        data = request.form.to_dict()

    # Check that all required inputs are present
    missing_fields = [
        feature for feature in FEATURES
        if feature not in data
        or data[feature] is None
        or str(data[feature]).strip() == ""
    ]

    if missing_fields:
        return jsonify({
            "error": "Missing required input fields",
            "missing_fields": missing_fields
        }), 400

    try:
        input_values = {}

        # Convert numerical inputs
        for feature in NUMERIC_FEATURES:
            input_values[feature] = float(data[feature])

        # Encode categorical inputs using training encoders
        for feature in ["Soil Type", "Crop Type"]:
            encoder = encoders.get(feature)

            if encoder is None:
                raise ValueError(
                    f"Encoder not found for {feature}"
                )

            category = str(data[feature]).strip()

            if category not in encoder.classes_:
                return jsonify({
                    "error": f"Unknown {feature}: {category}",
                    "valid_values": encoder.classes_.tolist()
                }), 400

            input_values[feature] = int(
                encoder.transform([category])[0]
            )

        # Preserve the exact training feature order
        input_df = pd.DataFrame(
            [[input_values[feature] for feature in FEATURES]],
            columns=FEATURES
        )

        # Predict encoded fertilizer class
        prediction = model.predict(input_df)[0]

        # Convert encoded class back to fertilizer name
        fertilizer_name = str(
            target_encoder.inverse_transform(
                [int(prediction)]
            )[0]
        )

        # Optional confidence score from Random Forest
        confidence = None

        if hasattr(model, "predict_proba"):
            probabilities = model.predict_proba(input_df)[0]
            confidence = round(float(max(probabilities)) * 100, 2)

        response = {
            "recommended_fertilizer": fertilizer_name,
            "fertilizer": fertilizer_name,
            "recommendation": fertilizer_name
        }

        if confidence is not None:
            response["confidence"] = confidence

        return jsonify(response), 200

    except (TypeError, ValueError) as e:
        return jsonify({
            "error": str(e)
        }), 400

    except Exception as e:
        print("Fertilizer prediction error:", e)

        return jsonify({
            "error": "Failed to generate fertilizer recommendation"
        }), 500
