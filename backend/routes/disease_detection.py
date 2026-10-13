import os
import tensorflow as tf
import numpy as np
from flask import Blueprint, request, jsonify
from tensorflow.keras.preprocessing import image
from io import BytesIO

# Blueprint
disease_bp = Blueprint("disease", __name__)

# ===============================
# MODEL PATH (adjusted for your structure)
# ===============================
BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
MODEL_PATH = os.path.join(BASE_DIR, "models", "plant_disease_model.h5")

# ===============================
# LOAD MODEL
# ===============================
try:
    model = tf.keras.models.load_model(MODEL_PATH, compile=False)
    print("✅ Disease detection model loaded successfully")
except Exception as e:
    print("❌ Error loading disease model:", e)
    model = None

# ===============================
# CLASS LABELS
# ===============================
CLASS_NAMES = [
    "Bacterial spot",
    "Early blight",
    "Late blight",
    "Leaf mold",
    "Septoria leaf spot",
    "Spider mites two spotted spider mite",
    "Target spot",
    "Tomato yellow leaf curl virus",
    "Tomato mosaic virus",
    "Healthy"
]

# ===============================
# IMAGE PREPROCESSING
# ===============================
def preprocess_image(img_file):
    img = image.load_img(BytesIO(img_file.read()), target_size=(224, 224))
    img_array = image.img_to_array(img)
    img_array = img_array / 255.0
    img_array = np.expand_dims(img_array, axis=0)
    return img_array

# ===============================
# API ROUTE
# ===============================
@disease_bp.route("/predict", methods=["POST"])
def predict_disease():
    if model is None:
        return jsonify({"error": "Model not loaded"}), 500

    if "image" not in request.files:
        return jsonify({"error": "No image file provided"}), 400

    file = request.files["image"]

    try:
        processed_image = preprocess_image(file)
        predictions = model.predict(processed_image)
        predicted_class = CLASS_NAMES[np.argmax(predictions)]
        confidence = float(np.max(predictions))

        # For simplicity, you can assign severity and suggestion based on disease
        severity_map = {
            "Healthy": "None",
            "Bacterial spot": "Moderate",
            "Early blight": "High",
            "Late blight": "High",
            "Leaf mold": "Moderate",
            "Septoria leaf spot": "Moderate",
            "Spider mites two spotted spider mite": "Moderate",
            "Target spot": "Moderate",
            "Tomato mosaic virus": "High",
            "Tomato yellow leaf curl virus": "High"
        }

        suggestion_map = {
            "Healthy": "No action needed.",
            "Bacterial spot": "Remove infected leaves and use copper-based fungicide.",
            "Early blight": "Prune infected leaves and consider fungicide spray.",
            "Late blight": "Remove affected plants and apply fungicide immediately.",
            "Leaf mold": "Increase airflow, avoid overhead watering.",
            "Septoria leaf spot": "Remove infected leaves, rotate crops.",
            "Spider mites two spotted spider mite": "Use insecticidal soap or miticide.",
            "Target spot": "Remove infected areas and treat with fungicide.",
            "Tomato mosaic virus": "Remove infected plants, control vectors.",
            "Tomato yellow leaf curl virus": "Control whiteflies, remove infected plants."
        }

        return jsonify({
            "disease": predicted_class,
            "confidence": round(confidence * 100, 2),
            "severity": severity_map.get(predicted_class, "Unknown"),
            "suggestion": suggestion_map.get(predicted_class, "Consult expert")
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500
