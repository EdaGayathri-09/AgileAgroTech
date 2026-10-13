import os
import matplotlib.pyplot as plt
from sklearn.metrics import confusion_matrix, ConfusionMatrixDisplay, accuracy_score
import joblib

# Create graphs folder
GRAPH_DIR = "../graphs"
os.makedirs(GRAPH_DIR, exist_ok=True)

# Load model (if separate file)
# model = joblib.load("../models/fertilizer_model.pkl")

# Predictions
y_pred = model.predict(X_test)

# -----------------------------------
# 📊 1. Feature Importance
# -----------------------------------
plt.figure()
plt.bar(FEATURES, model.feature_importances_)

plt.title("Feature Importance (Fertilizer Model)")
plt.xlabel("Features")
plt.ylabel("Importance")

plt.xticks(rotation=45)
plt.tight_layout()

plt.savefig(os.path.join(GRAPH_DIR, "fertilizer_feature_importance.png"))
plt.close()

# -----------------------------------
# 📊 2. Confusion Matrix
# -----------------------------------
cm = confusion_matrix(y_test, y_pred)

disp = ConfusionMatrixDisplay(confusion_matrix=cm)
disp.plot()

plt.title("Confusion Matrix (Fertilizer Model)")
plt.tight_layout()

plt.savefig(os.path.join(GRAPH_DIR, "fertilizer_confusion_matrix.png"))
plt.close()

# -----------------------------------
# 📊 3. Accuracy Score
# -----------------------------------
acc = accuracy_score(y_test, y_pred)
print("✅ Accuracy:", acc)

print("✅ All fertilizer graphs saved in:", GRAPH_DIR)