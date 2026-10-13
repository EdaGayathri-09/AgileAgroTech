from ultralytics import YOLO
import os

def train_weed_model():
    model = YOLO("yolov8n.pt")  # pretrained YOLO

    model.train(
        data="../dataset/weed-detection/data.yaml",
        epochs=50,
        imgsz=640
    )

    # save model to models/
    os.makedirs("models", exist_ok=True)
    model.save("models/weed_detection_model.pt")

if __name__ == "__main__":
    train_weed_model()
