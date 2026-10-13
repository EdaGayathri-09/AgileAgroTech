import os
import cv2
import numpy as np
import tensorflow as tf
from sklearn.metrics import classification_report, confusion_matrix, accuracy_score

# -----------------------------
# Paths
# -----------------------------
MODEL_PATH = "../models/weed_detection_model.h5"

IMAGE_DIR = "../dataset/weed-detection/images/val"
LABEL_DIR = "../dataset/weed-detection/labels/val"


# -----------------------------
# Load model
# -----------------------------
print("Loading model...")
model = tf.keras.models.load_model(MODEL_PATH)

print("Model loaded successfully.")
print("Input shape:", model.input_shape)
print("Output shape:", model.output_shape)


# -----------------------------
# Store actual and predicted labels
# -----------------------------
y_true = []
y_pred = []


# -----------------------------
# Get all images
# -----------------------------
image_files = [
    f for f in os.listdir(IMAGE_DIR)
    if f.lower().endswith((".jpg", ".jpeg", ".png"))
]

print("\nNumber of images found:", len(image_files))


# -----------------------------
# Process each image
# -----------------------------
for image_file in image_files:

    image_path = os.path.join(IMAGE_DIR, image_file)

    # Corresponding YOLO label file
    label_file = os.path.splitext(image_file)[0] + ".txt"
    label_path = os.path.join(LABEL_DIR, label_file)

    # Read image
    image = cv2.imread(image_path)

    if image is None:
        print("Could not read:", image_file)
        continue

    # Resize to model input size
    image = cv2.resize(image, (224, 224))

    # OpenCV uses BGR, convert to RGB
    image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

    # Normalize
    image = image / 255.0

    # Add batch dimension
    image = np.expand_dims(image, axis=0)


    # -----------------------------
    # Get true label
    # -----------------------------
    #
    # YOLO label format:
    #
    # class_id x_center y_center width height
    #
    # Example:
    # 0 0.52 0.48 0.30 0.40
    #
    # If file contains an object -> weed
    # If file is empty -> no weed
    #

    if os.path.exists(label_path):

        with open(label_path, "r") as f:
            lines = f.readlines()

        if len(lines) > 0:
            true_label = 1       # Weed
        else:
            true_label = 0       # No weed

    else:
        print("Label file not found:", label_file)
        continue


    # -----------------------------
    # Model prediction
    # -----------------------------
    prediction = model.predict(image, verbose=0)[0][0]

    predicted_label = 1 if prediction >= 0.5 else 0


    # Store results
    y_true.append(true_label)
    y_pred.append(predicted_label)


# -----------------------------
# Evaluation
# -----------------------------
print("\n==============================")
print("Evaluation Results")
print("==============================")

accuracy = accuracy_score(y_true, y_pred)

print("\nAccuracy:", accuracy)


print("\nClassification Report:\n")

print(
    classification_report(
        y_true,
        y_pred,
        target_names=["No Weed", "Weed"],
        zero_division=0
    )
)


print("Confusion Matrix:\n")

print(
    confusion_matrix(
        y_true,
        y_pred
    )
)