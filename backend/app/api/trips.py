from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.database import get_db
from app.models.trip import Trip

router = APIRouter(prefix="/trips", tags=["trips"])

@router.get("/stats")
def stats(db: Session = Depends(get_db)):
    total, avg_fare, avg_dist = db.query(
        func.count(Trip.id), func.avg(Trip.fare), func.avg(Trip.distance_km)
    ).one()
    return {"total_trips": total, "avg_fare": round(avg_fare or 0, 2), "avg_distance_km": round(avg_dist or 0, 2)}

@router.get("/daily")
def daily(db: Session = Depends(get_db)):
    rows = db.query(func.date(Trip.timestamp), func.count(), func.avg(Trip.fare))\
             .group_by(func.date(Trip.timestamp)).order_by(func.date(Trip.timestamp)).all()
    return [{"date": str(r[0]), "trips": r[1], "avg_fare": round(r[2], 2)} for r in rows]

@router.get("/hourly")
def hourly(db: Session = Depends(get_db)):
    rows = db.query(Trip.hour, func.count(), func.avg(Trip.fare))\
             .group_by(Trip.hour).order_by(Trip.hour).all()
    return [{"hour": r[0], "trips": r[1], "avg_fare": round(r[2], 2)} for r in rows]

@router.get("/by-day-of-week")
def by_dow(db: Session = Depends(get_db)):
    days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]
    rows = db.query(Trip.day_of_week, func.count(), func.avg(Trip.fare))\
             .group_by(Trip.day_of_week).order_by(Trip.day_of_week).all()
    return [{"day": days[r[0]], "trips": r[1], "avg_fare": round(r[2], 2)} for r in rows]

@router.get("/locations")
def locations(db: Session = Depends(get_db)):
    rows = db.query(Trip.pickup_location, func.count())\
             .group_by(Trip.pickup_location).order_by(func.count().desc()).limit(10).all()
    return [{"location": r[0], "trips": r[1]} for r in rows]
