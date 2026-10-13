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