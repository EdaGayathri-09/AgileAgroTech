
from ultralytics import YOLO

# Load trained model
model = YOLO("../models/best (1).pt")

# Validate and calculate confusion matrix
results = model.val(
    data="../dataset/weed-detection/data.yaml",
    split="val",
    plots=True
)

# Print metrics
print("\n========== YOLO Evaluation Results ==========")
print(f"Precision:  {results.box.mp:.4f}")
print(f"Recall:     {results.box.mr:.4f}")
print(f"mAP@50:     {results.box.map50:.4f}")
print(f"mAP@50-95:  {results.box.map:.4f}")

# Print confusion matrix
cm = results.confusion_matrix.matrix

print("\n========== Confusion Matrix ==========")
print("Class order:", model.names)
print("Rows = Actual classes, Columns = Predicted classes")
print(cm.astype(int))
