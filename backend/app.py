from flask import Flask
from flask_cors import CORS

from routes.disease_detection import disease_bp
from routes.weed_detection import weed_bp
from routes.yield_prediction import yield_bp
from routes.fertilizer_recommendation import fertilizer_bp


# =========================================================
# CREATE FLASK APPLICATION
# =========================================================

app = Flask(__name__)


# =========================================================
# ENABLE CORS
# =========================================================

CORS(app)


# =========================================================
# REGISTER BLUEPRINTS
# =========================================================

# Plant Disease Detection
app.register_blueprint(
    disease_bp,
    url_prefix="/disease"
)


# Weed Detection
app.register_blueprint(
    weed_bp,
    url_prefix="/weed"
)


# Crop Yield Prediction
app.register_blueprint(
    yield_bp,
    url_prefix="/yield"
)


app.register_blueprint(
    fertilizer_bp,
    url_prefix="/api/fertilizer"
)

# =========================================================
# RUN APPLICATION
# =========================================================

if __name__ == "__main__":

    app.run(
        debug=True
    )

