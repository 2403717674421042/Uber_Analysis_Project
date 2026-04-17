import pandas as pd
import numpy as np

FEATURES = ["distance_km", "duration_minutes", "hour", "day_of_week",
            "speed_kmh", "is_peak_hour", "is_weekend"]

def engineer(df: pd.DataFrame) -> pd.DataFrame:
    df = df.copy()
    df["speed_kmh"] = df["distance_km"] / (df["duration_minutes"] / 60).replace(0, np.nan)
    df["is_peak_hour"] = df["hour"].isin([7, 8, 9, 17, 18, 19]).astype(int)
    df["is_weekend"] = (df["day_of_week"] >= 5).astype(int)
    return df[FEATURES]
