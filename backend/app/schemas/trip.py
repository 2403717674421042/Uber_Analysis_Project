from pydantic import BaseModel
from datetime import datetime

class TripBase(BaseModel):
    pickup_location: str
    dropoff_location: str
    distance_km: float
    duration_minutes: float
    fare: float
    timestamp: datetime
    day_of_week: int
    hour: int

class TripOut(TripBase):
    id: int
    class Config:
        from_attributes = True
