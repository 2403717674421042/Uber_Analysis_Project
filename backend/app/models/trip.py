from sqlalchemy import Column, Integer, Float, String, DateTime
from app.database import Base

class Trip(Base):
    __tablename__ = "trips"
    
    id = Column(Integer, primary_key=True)
    pickup_location = Column(String)
    dropoff_location = Column(String)
    distance_km = Column(Float)
    duration_minutes = Column(Float)
    fare = Column(Float)
    timestamp = Column(DateTime)
    day_of_week = Column(Integer)
    hour = Column(Integer)
