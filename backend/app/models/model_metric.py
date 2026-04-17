from sqlalchemy import Column, Integer, Float, String, DateTime
from datetime import datetime
from app.database import Base

class ModelMetric(Base):
    __tablename__ = "model_metrics"

    id = Column(Integer, primary_key=True)
    model_name = Column(String)
    r2_score = Column(Float)
    rmse = Column(Float)
    mae = Column(Float)
    trained_at = Column(DateTime, default=datetime.utcnow)
