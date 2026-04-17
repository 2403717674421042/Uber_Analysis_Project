import os, joblib
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score, mean_squared_error, mean_absolute_error
from xgboost import XGBRegressor
import numpy as np
from app.ml.feature_engineering import engineer
from app.config import settings

def train(df: pd.DataFrame):
    X = engineer(df)
    y = df["fare"]
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    models = {
        "linear_regression": LinearRegression(),
        "random_forest": RandomForestRegressor(n_estimators=100, random_state=42),
        "xgboost": XGBRegressor(n_estimators=200, learning_rate=0.1, random_state=42),
    }

    os.makedirs(settings.MODEL_PATH, exist_ok=True)
    results = {}

    for name, model in models.items():
        model.fit(X_train, y_train)
        preds = model.predict(X_test)
        results[name] = {
            "r2": round(r2_score(y_test, preds), 4),
            "rmse": round(np.sqrt(mean_squared_error(y_test, preds)), 2),
            "mae": round(mean_absolute_error(y_test, preds), 2),
        }
        joblib.dump(model, f"{settings.MODEL_PATH}{name}.pkl")

    return results
