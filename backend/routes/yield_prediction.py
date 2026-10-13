import os
import joblib
import pandas as pd

from flask import Blueprint, request, jsonify


# =========================================================
# BLUEPRINT
# =========================================================

yield_bp = Blueprint("yield", __name__)


# =========================================================
# MODEL PATHS
# =========================================================

# Current file:
#
# AgileAgroTech/
# ├── models/
# │   ├── crop_yield_model.pkl
# │   └── encoders.pkl
# │
# └── backend/
#     └── routes/
#         └── yield_prediction.py   <-- current file
#
# We need:
# routes -> backend -> AgileAgroTech -> models


BASE_DIR = os.path.abspath(
    os.path.join(
        os.path.dirname(__file__),
        "..",
        ".."
    )
)


MODEL_PATH = os.path.join(
    BASE_DIR,
    "models",
    "crop_yield_model.pkl"
)


ENCODER_PATH = os.path.join(
    BASE_DIR,
    "models",
    "encoders.pkl"
)


# =========================================================
# LOAD MODEL AND ENCODERS
# =========================================================

try:

    model = joblib.load(MODEL_PATH)

    encoders = joblib.load(ENCODER_PATH)

    area_encoder = encoders["area"]

    item_encoder = encoders["item"]

    print("✅ Crop yield model loaded successfully")
    print("✅ Crop yield encoders loaded successfully")

    print(
        f"✅ Number of areas: {len(area_encoder.classes_)}"
    )

    print(
        f"✅ Number of crops: {len(item_encoder.classes_)}"
    )

except Exception as e:

    print(
        "❌ Error loading crop yield model:",
        e
    )

    model = None
    area_encoder = None
    item_encoder = None


# =========================================================
# GET AREAS AND CROPS
# =========================================================

@yield_bp.route("/options", methods=["GET"])
def get_yield_options():

    if (
        area_encoder is None
        or item_encoder is None
    ):

        return jsonify({
            "success": False,
            "error": "Yield encoders are not loaded"
        }), 500


    return jsonify({

        "success": True,

        "areas": area_encoder.classes_.tolist(),

        "crops": item_encoder.classes_.tolist()

    })


# =========================================================
# PREDICT CROP YIELD
# =========================================================

@yield_bp.route("/predict", methods=["POST"])
def predict_yield():

    if model is None:

        return jsonify({
            "success": False,
            "error": "Crop yield model is not loaded"
        }), 500


    try:

        data = request.get_json()


        if not data:

            return jsonify({
                "success": False,
                "error": "No input data provided"
            }), 400


        # -------------------------------------------------
        # Get input values
        # -------------------------------------------------

        area = data.get("area")

        item = data.get("item")

        year = data.get("year")

        rainfall = data.get(
            "average_rain_fall_mm_per_year"
        )

        avg_temp = data.get("avg_temp")

        pesticides = data.get(
            "pesticides_tonnes"
        )


        # -------------------------------------------------
        # Validate fields
        # -------------------------------------------------

        if (
            area is None
            or item is None
            or year is None
            or rainfall is None
            or avg_temp is None
            or pesticides is None
        ):

            return jsonify({

                "success": False,

                "error":
                    "All six input fields are required"

            }), 400


        # -------------------------------------------------
        # Validate area
        # -------------------------------------------------

        if area not in area_encoder.classes_:

            return jsonify({

                "success": False,

                "error":
                    f"Unknown area: {area}"

            }), 400


        # -------------------------------------------------
        # Validate crop
        # -------------------------------------------------

        if item not in item_encoder.classes_:

            return jsonify({

                "success": False,

                "error":
                    f"Unknown crop: {item}"

            }), 400


        # -------------------------------------------------
        # Encode categorical values
        # -------------------------------------------------

        area_encoded = area_encoder.transform(
            [area]
        )[0]


        item_encoded = item_encoder.transform(
            [item]
        )[0]


        # -------------------------------------------------
        # Convert numeric values
        # -------------------------------------------------

        try:

            year = float(year)

            rainfall = float(rainfall)

            avg_temp = float(avg_temp)

            pesticides = float(pesticides)

        except ValueError:

            return jsonify({

                "success": False,

                "error":
                    "Year, rainfall, temperature and pesticides must be numeric"

            }), 400


        # -------------------------------------------------
        # Create model input
        # -------------------------------------------------

        input_data = pd.DataFrame([{

            "Area": area_encoded,

            "Item": item_encoded,

            "Year": year,

            "average_rain_fall_mm_per_year":
                rainfall,

            "avg_temp":
                avg_temp,

            "pesticides_tonnes":
                pesticides

        }])


        # -------------------------------------------------
        # Prediction
        # -------------------------------------------------

        prediction = model.predict(
            input_data
        )[0]


        # -------------------------------------------------
        # Return response
        # -------------------------------------------------

        return jsonify({

            "success": True,

            "crop": item,

            "area": area,

            "predicted_yield":
                float(prediction),

            "unit": "hg/ha"

        })


    except Exception as e:

        print(
            "❌ Yield prediction error:",
            e
        )

        return jsonify({

            "success": False,

            "error": str(e)

        }), 500

