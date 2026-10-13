import pandas as pd
import joblib
import os
import matplotlib.pyplot as plt

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, confusion_matrix, ConfusionMatrixDisplay

# =========================
# 📁 Paths
# =========================
DATA_PATH = "../dataset/fertilizer-recommendation.csv"
MODEL_DIR = "../models"
GRAPH_DIR = "../graphs"

MODEL_PATH = os.path.join(MODEL_DIR, "fertilizer_model.pkl")
ENCODER_PATH = os.path.join(MODEL_DIR, "fertilizer_encoders.pkl")

os.makedirs(MODEL_DIR, exist_ok=True)
os.makedirs(GRAPH_DIR, exist_ok=True)

# =========================
# 📊 Load dataset
# =========================
df = pd.read_csv(DATA_PATH)
print("✅ Dataset loaded")
print("Columns:", df.columns)

# =========================
# 🎯 Target & Features
# =========================
TARGET = "Fertilizer"

X = df.drop(columns=[TARGET])
y = df[TARGET]

FEATURES = X.columns  # ✅ FIXED

# =========================
# 🔤 Encode categorical columns
# =========================
encoders = {}

for col in X.columns:
    if X[col].dtype == "object":
        le = LabelEncoder()
        X[col] = le.fit_transform(X[col])
        encoders[col] = le

# Encode target
target_encoder = LabelEncoder()
y = target_encoder.fit_transform(y)
encoders["Fertilizer"] = target_encoder

# =========================
# ✂ Split data
# =========================
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# =========================
# 🤖 Train model
# =========================
model = RandomForestClassifier(
    n_estimators=200,
    random_state=42
)

model.fit(X_train, y_train)

print("✅ Model trained")

# =========================
# 🔮 Predictions
# =========================
y_pred = model.predict(X_test)

# =========================
# 📊 1. Feature Importance
# =========================
plt.figure()
plt.bar(FEATURES, model.feature_importances_)

plt.title("Feature Importance (Fertilizer Model)")
plt.xlabel("Features")
plt.ylabel("Importance")

plt.xticks(rotation=45)
plt.tight_layout()

plt.savefig(os.path.join(GRAPH_DIR, "fertilizer_feature_importance.png"))
plt.close()

# =========================
# 📊 2. Confusion Matrix
# =========================
cm = confusion_matrix(y_test, y_pred)

disp = ConfusionMatrixDisplay(confusion_matrix=cm)
disp.plot()

plt.title("Confusion Matrix (Fertilizer Model)")
plt.tight_layout()

plt.savefig(os.path.join(GRAPH_DIR, "fertilizer_confusion_matrix.png"))
plt.close()

# =========================
# 📊 3. Accuracy
# =========================
accuracy = accuracy_score(y_test, y_pred)

print("🎯 Accuracy:", round(accuracy, 4))

# =========================
# 💾 Save model & encoders
# =========================
joblib.dump(model, MODEL_PATH)
joblib.dump(encoders, ENCODER_PATH)

print("✅ Model saved at:", MODEL_PATH)
print("✅ Encoders saved at:", ENCODER_PATH)
print("✅ Graphs saved in:", GRAPH_DIR)