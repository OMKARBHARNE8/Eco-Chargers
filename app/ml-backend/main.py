from fastapi import FastAPI, Header, HTTPException
import joblib
import os
from dotenv import load_dotenv
import numpy as np
from typing import List

load_dotenv()

API_KEY = os.getenv("API_KEY")

app = FastAPI()

# Resolve model paths relative to this file so imports work from any cwd
BASE_DIR = os.path.dirname(__file__)
models_dir = os.path.join(BASE_DIR, "models")

# Load models once at startup (use safe paths)
model1 = joblib.load(os.path.join(models_dir, "battery_model.pkl"))
model2 = joblib.load(os.path.join(models_dir, "feature_scaler.pkl"))
model3 = joblib.load(os.path.join(models_dir, "rul_model.pkl"))
model4 = joblib.load(os.path.join(models_dir, "temperature_model.pkl"))

def verify_api_key(x_api_key: str = Header(...)):
    if API_KEY is None:
        # If no API key configured, report server config error
        raise HTTPException(status_code=500, detail="Server API key not configured")
    if x_api_key != API_KEY:
        raise HTTPException(status_code=401, detail="Invalid API key")


@app.post("/predict")
def predict(data: List[float], x_api_key: str = Header(...)):
    verify_api_key(x_api_key)

    arr = np.array(data).reshape(1, -1)

    return {
        "model1": float(model1.predict(arr)[0]),
        "model2": float(model2.predict(arr)[0]),
        "model3": float(model3.predict(arr)[0]),
        "model4": float(model4.predict(arr)[0]),
    }

