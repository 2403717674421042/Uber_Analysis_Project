from app.database import SessionLocal
from app.models.model_metric import ModelMetric
from app.ml.trainer import train
from app.ml.data_generator import generate

df = generate()
results = train(df)

db = SessionLocal()
for name, metrics in results.items():
    db.add(ModelMetric(model_name=name, r2_score=metrics["r2"],
                       rmse=metrics["rmse"], mae=metrics["mae"]))
db.commit()
db.close()

for name, m in results.items():
    print(f"{name}: R²={m['r2']} RMSE={m['rmse']} MAE={m['mae']}")
