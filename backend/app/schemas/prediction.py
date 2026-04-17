from pydantic import BaseModel
from typing import List

class PredictRequest(BaseModel):
    distance_km: float
    duration_minutes: float
    hour: int
    day_of_week: int

class PredictResponse(BaseModel):
    predicted_fare: float
    model_used: str

class BatchPredictRequest(BaseModel):
    trips: List[PredictRequest]

class BatchPredictResponse(BaseModel):
    predictions: List[float]
    model_used: str
