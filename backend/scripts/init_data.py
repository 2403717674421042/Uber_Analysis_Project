from app.database import SessionLocal, Base, engine
from app.models.trip import Trip
from app.ml.data_generator import generate

Base.metadata.create_all(bind=engine)
db = SessionLocal()

if db.query(Trip).count() == 0:
    df = generate()
    db.bulk_insert_mappings(Trip, df.to_dict(orient="records"))
    db.commit()
    print(f"Inserted {len(df)} trips.")
else:
    print("Data already exists.")

db.close()
