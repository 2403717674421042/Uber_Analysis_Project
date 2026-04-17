import pandas as pd
import numpy as np
from datetime import datetime, timedelta

LOCATIONS = ["Koramangala", "Indiranagar", "Whitefield", "MG Road", "Electronic City",
             "HSR Layout", "Marathahalli", "Jayanagar", "BTM Layout", "Yelahanka"]

def generate(n=10000):
    np.random.seed(42)
    start = datetime(2024, 1, 1)
    
    data = {
        "pickup_location": np.random.choice(LOCATIONS, n),
        "dropoff_location": np.random.choice(LOCATIONS, n),
        "distance_km": np.random.uniform(2, 30, n),
        "duration_minutes": np.random.uniform(10, 90, n),
        "timestamp": [start + timedelta(minutes=int(i*10)) for i in range(n)],
    }
    
    df = pd.DataFrame(data)
    df["day_of_week"] = df["timestamp"].dt.dayofweek
    df["hour"] = df["timestamp"].dt.hour
    
    base = 30 + df["distance_km"] * 12 + df["duration_minutes"] * 2
    peak = np.where(df["hour"].isin([7,8,9,17,18,19]), 1.3, 1.0)
    weekend = np.where(df["day_of_week"] >= 5, 0.9, 1.0)
    df["fare"] = base * peak * weekend + np.random.normal(0, 15, n)
    df["fare"] = df["fare"].clip(50, 1000)
    
    return df
