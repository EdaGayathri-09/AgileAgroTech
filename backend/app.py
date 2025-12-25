from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image
import numpy as np
import os

app = Flask(__name__)
CORS(app)

# Correct path to the model
MODEL_PATH = os.path.join(os.path.dirname(__file__), "..", "models", "plant_disease_model.h5")
MODEL_PATH = os.path.abspath(MODEL_PATH)

# Load the model once at startup
model = load_model(MODEL_PATH)

# Example: class labels for your plant disease model
CLASS_NAMES = [
    'Bacterial_spot', 'Early_blight', 'Late_blight', 'Leaf_Mold',
    'Septoria_leaf_spot', 'Spider_mites Two-spotted_spider_mite',
    'Target_Spot', 'Tomato_mosaic_virus', 'Tomato_Yellow_Leaf_Curl_Virus',
    'healthy'
]

# Add class-specific details
CLASS_DETAILS = {
    'Bacterial_spot': {
        'severity': 'High',
        'actions': [
            "Remove infected leaves immediately.",
            "Apply recommended bactericide.",
            "Avoid overhead irrigation."
        ]
    },
    'Early_blight': {
        'severity': 'Moderate',
        'actions': [
            "Apply fungicide within 24 hours.",
            "Prune affected areas.",
            "Ensure proper spacing between plants."
        ]
    },
    'Late_blight': {
        'severity': 'High',
        'actions': [
            "Apply copper-based fungicide.",
            "Remove infected plants to prevent spread.",
            "Avoid watering foliage."
        ]
    },
    'Leaf_Mold': {
        'severity': 'Moderate',
        'actions': [
            "Remove affected leaves.",
            "Improve air circulation.",
            "Apply recommended fungicide."
        ]
    },
    'Septoria_leaf_spot': {
        'severity': 'Moderate',
        'actions': [
            "Remove infected leaves.",
            "Apply fungicide as per instructions.",
            "Avoid wetting leaves during irrigation."
        ]
    },
    'Spider_mites Two-spotted_spider_mite': {
        'severity': 'Moderate',
        'actions': [
            "Spray miticide or insecticidal soap.",
            "Remove heavily infested leaves.",
            "Increase humidity to deter mites."
        ]
    },
    'Target_Spot': {
        'severity': 'Moderate',
        'actions': [
            "Apply fungicide promptly.",
            "Remove affected plant parts.",
            "Monitor surrounding plants."
        ]
    },
    'Tomato_mosaic_virus': {
        'severity': 'High',
        'actions': [
            "Remove infected plants.",
            "Disinfect tools and hands after handling plants.",
            "Prevent contact with healthy plants."
        ]
    },
    'Tomato_Yellow_Leaf_Curl_Virus': {
        'severity': 'High',
        'actions': [
            "Remove infected plants immediately.",
            "Control whitefly vectors.",
            "Monitor remaining plants carefully."
        ]
    },
    'healthy': {
        'severity': 'None',
        'actions': ["No action required, plant is healthy."]
    }
}

@app.route('/')
def index():
    return "AgroSmart Backend is Running!"

@app.route('/predict', methods=['POST'])
def predict():
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'No file provided'}), 400

        file = request.files['file']
        if file.filename == '':
            return jsonify({'error': 'Empty filename'}), 400

        # Save uploaded image temporarily
        img_path = os.path.join("temp_image.jpg")
        file.save(img_path)

        # Preprocess image
        img = image.load_img(img_path, target_size=(224, 224))  # Make sure target_size matches your model
        img_array = image.img_to_array(img)
        img_array = np.expand_dims(img_array, axis=0)
        img_array /= 255.0

        # Make prediction
        predictions = model.predict(img_array)
        predicted_class = CLASS_NAMES[np.argmax(predictions[0])]
        confidence = f"{np.max(predictions[0]) * 100:.2f}%"
        details = CLASS_DETAILS.get(predicted_class, {
            'severity': 'Unknown',
            'actions': ["Follow general plant care instructions."]
        })

        # Remove temp image
        os.remove(img_path)

        return jsonify({
            'status': predicted_class,
            'confidence': confidence,
            'severity': details['severity'],
            'actions': details['actions']
        })

    except Exception as e:
        print("Error:", e)  # <-- This will print the real error in backend terminal
        return jsonify({'error': 'Server processing failed'}), 500

if __name__ == '__main__':
    app.run(debug=True)
