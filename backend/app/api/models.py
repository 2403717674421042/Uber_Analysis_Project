import os, joblib
import pandas as pd
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.model_metric import ModelMetric
from app.ml.trainer import train
from app.ml.data_generator import generate
from app.config import settings

router = APIRouter(prefix="/model", tags=["models"])

@router.post("/train")
def train_models(db: Session = Depends(get_db)):
    df = generate()
    results = train(df)
    for name, metrics in results.items():
        db.add(ModelMetric(model_name=name, r2_score=metrics["r2"],
                           rmse=metrics["rmse"], mae=metrics["mae"]))
    db.commit()
    return results

@router.get("/metrics")
def get_metrics(db: Session = Depends(get_db)):
    rows = db.query(ModelMetric).order_by(ModelMetric.trained_at.desc()).limit(9).all()
    return [{"model": r.model_name, "r2": r.r2_score, "rmse": r.rmse,
             "mae": r.mae, "trained_at": r.trained_at} for r in rows]

@router.get("/feature-importance")
def feature_importance():
    path = f"{settings.MODEL_PATH}xgboost.pkl"
    if not os.path.exists(path):
        return {"error": "Model not trained"}
    model = joblib.load(path)
    features = ["distance_km","duration_minutes","hour","day_of_week","speed_kmh","is_peak_hour","is_weekend"]
    return dict(zip(features, [round(float(i), 4) for i in model.feature_importances_]))

@router.get("/comparison")
def comparison(db: Session = Depends(get_db)):
    rows = db.query(ModelMetric).order_by(ModelMetric.trained_at.desc()).limit(9).all()
    return [{"model": r.model_name, "r2": r.r2_score, "rmse": r.rmse, "mae": r.mae} for r in rows]

@router.get("/status")
def status():
    models = ["xgboost", "random_forest", "linear_regression"]
    return {m: os.path.exists(f"{settings.MODEL_PATH}{m}.pkl") for m in models}
