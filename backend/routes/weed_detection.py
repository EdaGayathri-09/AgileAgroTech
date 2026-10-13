import os
import io
import base64
from flask import Blueprint, request, jsonify
from PIL import Image
from ultralytics import YOLO

weed_bp = Blueprint("weed", __name__)

# Load the model once
# Ensure your model file is in the 'models' folder at the root
BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
MODEL_PATH = os.path.join(BASE_DIR, "models", "weed_detection_model.pt")
model = YOLO(MODEL_PATH)

@weed_bp.route("/predict", methods=["POST"])
def predict_weed():
    if "image" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files["image"]
    
    try:
        # 1. Load image
        img_bytes = file.read()
        img = Image.open(io.BytesIO(img_bytes))

        # 2. Run YOLO Inference
        # imgsz=640 is standard; conf=0.25 ignores low-confidence noise
        results = model.predict(source=img, imgsz=640, conf=0.25)
        
        # 3. Draw Boxes (The "Plot" method)
        # results[0].plot() returns a BGR numpy array (OpenCV format)
        annotated_array = results[0].plot() 
        
        # 4. Convert Annotated Image to Base64
        annotated_img = Image.fromarray(annotated_array[..., ::-1]) # Convert BGR to RGB for PIL
        buffered = io.BytesIO()
        annotated_img.save(buffered, format="JPEG")
        img_base64 = base64.b64encode(buffered.getvalue()).decode('utf-8')

        # 5. Extract Data
        boxes = results[0].boxes
        count = len(boxes)
        # Average confidence of all detected boxes
        avg_conf = (sum(boxes.conf).item() / count * 100) if count > 0 else 0

        return jsonify({
            "weed": "Weed" if count > 0 else "Crop",
            "count": count,
            "confidence": round(avg_conf, 2),
            "image": f"data:image/jpeg;base64,{img_base64}", # This is the magic string
            "severity": "High" if count > 5 else "Moderate" if count > 0 else "None",
            "suggestion": "Manual weeding or herbicide required." if count > 0 else "Field looks healthy."
        })

    except Exception as e:
        print(f"Error: {e}")
        return jsonify({"error": str(e)}), 500