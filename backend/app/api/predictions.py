from fastapi import APIRouter
from app.schemas.prediction import PredictRequest, PredictResponse, BatchPredictRequest, BatchPredictResponse
from app.ml import predictor

router = APIRouter(prefix="/predict", tags=["predictions"])

@router.post("/fare", response_model=PredictResponse)
def predict_fare(req: PredictRequest):
    fare = predictor.predict(req.model_dump())
    return {"predicted_fare": fare, "model_used": "xgboost"}

@router.post("/batch", response_model=BatchPredictResponse)
def predict_batch(req: BatchPredictRequest):
    preds = predictor.predict_batch([t.model_dump() for t in req.trips])
    return {"predictions": preds, "model_used": "xgboost"}
