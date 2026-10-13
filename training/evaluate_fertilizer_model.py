import pandas as pd
import joblib
from sklearn.metrics import classification_report, accuracy_score, confusion_matrix

# Paths
DATASET_PATH = "../dataset/fertilizer-recommendation.csv"
MODEL_PATH = "../models/fertilizer_model.pkl"
ENCODERS_PATH = "../models/fertilizer_encoders.pkl"

# Load dataset
df = pd.read_csv(DATASET_PATH)
print("Dataset loaded")
print("Columns:", df.columns)

# Load model and encoders
model = joblib.load(MODEL_PATH)
encoders = joblib.load(ENCODERS_PATH)

# Features and target
TARGET = "Fertilizer"
X = df.drop(columns=[TARGET])
y = df[TARGET]

# Encode categorical features
for col in X.columns:
    if col in encoders:
        X[col] = encoders[col].transform(X[col])

# Encode target
if TARGET in encoders:
    y_encoded = encoders[TARGET].transform(y)
else:
    y_encoded = y  # If target wasn't encoded (rare)

# Predict
y_pred_encoded = model.predict(X)

# Convert numeric predictions back to original labels
if TARGET in encoders:
    y_pred = encoders[TARGET].inverse_transform(y_pred_encoded)
    y_true = y
else:
    y_pred = y_pred_encoded
    y_true = y

# Evaluation
print("\n📊 Fertilizer Model Evaluation\n")
print("Accuracy:", accuracy_score(y_true, y_pred))
print("\nClassification Report:\n")
print(classification_report(y_true, y_pred))
print("\nConfusion Matrix:\n")
print(confusion_matrix(y_true, y_pred))
