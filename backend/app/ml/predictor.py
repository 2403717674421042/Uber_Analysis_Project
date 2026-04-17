import joblib, os
import pandas as pd
from app.ml.feature_engineering import engineer
from app.config import settings

_model = None

def _load():
    global _model
    path = f"{settings.MODEL_PATH}xgboost.pkl"
    if _model is None and os.path.exists(path):
        _model = joblib.load(path)
    return _model

def predict(data: dict) -> float:
    model = _load()
    if model is None:
        raise RuntimeError("Model not trained yet. Run train_model.py first.")
    df = engineer(pd.DataFrame([data]))
    return round(float(model.predict(df)[0]), 2)

def predict_batch(records: list) -> list:
    model = _load()
    if model is None:
        raise RuntimeError("Model not trained yet.")
    df = engineer(pd.DataFrame(records))
    return [round(float(p), 2) for p in model.predict(df)]
