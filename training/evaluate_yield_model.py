import pandas as pd
import joblib
import numpy as np
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

DATA_PATH = "../dataset/crop-yield/yield_df.csv"
MODEL_PATH = "../models/crop_yield_model.pkl"
ENCODER_PATH = "../models/encoders.pkl"

df = pd.read_csv(DATA_PATH)
df.drop(columns=["Unnamed: 0"], inplace=True)

model = joblib.load(MODEL_PATH)
encoders = joblib.load(ENCODER_PATH)

df["Area"] = encoders["area"].transform(df["Area"])
df["Item"] = encoders["item"].transform(df["Item"])

X = df[list(model.feature_names_in_)]
y = df["hg/ha_yield"]

y_pred = model.predict(X)

print("\n📊 Crop Yield Model Evaluation")
print("MAE :", mean_absolute_error(y, y_pred))
print("MSE :", mean_squared_error(y, y_pred))
print("RMSE:", np.sqrt(mean_squared_error(y, y_pred)))
print("R²  :", r2_score(y, y_pred))
