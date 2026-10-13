import pandas as pd
import joblib
import os
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import LabelEncoder

# Paths
DATA_PATH = "../dataset/crop-yield/yield_df.csv"
MODEL_DIR = "../models"
MODEL_PATH = os.path.join(MODEL_DIR, "crop_yield_model.pkl")
ENCODER_PATH = os.path.join(MODEL_DIR, "encoders.pkl")

os.makedirs(MODEL_DIR, exist_ok=True)

# Load data
df = pd.read_csv(DATA_PATH)

# Drop unwanted column
df.drop(columns=["Unnamed: 0"], inplace=True)

# Encode categorical columns
area_encoder = LabelEncoder()
item_encoder = LabelEncoder()

df["Area"] = area_encoder.fit_transform(df["Area"])
df["Item"] = item_encoder.fit_transform(df["Item"])

# Save encoders
joblib.dump(
    {"area": area_encoder, "item": item_encoder},
    ENCODER_PATH
)

# Features & target
FEATURES = [
    "Area",
    "Item",
    "Year",
    "average_rain_fall_mm_per_year",
    "avg_temp",
    "pesticides_tonnes"
]
TARGET = "hg/ha_yield"

X = df[FEATURES]
y = df[TARGET]

# Split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Train
model = RandomForestRegressor(n_estimators=100, random_state=42)
model.fit(X_train, y_train)
import os
import matplotlib.pyplot as plt

# ✅ Create graphs folder if not exists
GRAPH_DIR = "../graphs"
os.makedirs(GRAPH_DIR, exist_ok=True)

# ✅ Predictions
y_pred = model.predict(X_test)

# -----------------------------------
# 📊 1. Feature Importance
# -----------------------------------
plt.figure()
importances = model.feature_importances_
plt.bar(FEATURES, importances)

plt.title("Feature Importance (Random Forest)")
plt.xlabel("Features")
plt.ylabel("Importance")

plt.xticks(rotation=45)
plt.tight_layout()

plt.savefig(os.path.join(GRAPH_DIR, "feature_importance.png"))
plt.close()

# -----------------------------------
# 📊 2. Actual vs Predicted
# -----------------------------------
plt.figure()
plt.scatter(y_test, y_pred)

plt.xlabel("Actual Yield")
plt.ylabel("Predicted Yield")

plt.title("Actual vs Predicted Yield")

plt.tight_layout()

plt.savefig(os.path.join(GRAPH_DIR, "prediction.png"))
plt.close()

# -----------------------------------
# 📊 3. Error Distribution (Optional)
# -----------------------------------
errors = y_test - y_pred

plt.figure()
plt.hist(errors, bins=20)

plt.title("Error Distribution")
plt.xlabel("Prediction Error")
plt.ylabel("Frequency")

plt.tight_layout()

plt.savefig(os.path.join(GRAPH_DIR, "error_distribution.png"))
plt.close()

# -----------------------------------
# 📊 4. Print Model Score
# -----------------------------------
score = model.score(X_test, y_test)
print("✅ R² Score:", score)

print("✅ All graphs saved in:", GRAPH_DIR)

# Save model
joblib.dump(model, MODEL_PATH)

print("✅ Crop yield model trained & encoders saved")
