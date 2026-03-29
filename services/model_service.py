import joblib
import numpy as np
import os
import joblib
import numpy as np
import os

# Get backend folder path
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Build model paths
model_path = os.path.join(BASE_DIR,"models","regressor.pkl")

scaler_path = os.path.join(BASE_DIR,"models","scaler.pkl")

# Load models
model = joblib.load(model_path)

scaler = joblib.load(scaler_path)


def predict_house_price(features):

    features_array = np.array(features).reshape(1,-1)

    scaled_data = scaler.transform(features_array)

    prediction = model.predict(scaled_data)

    return float(prediction[0])