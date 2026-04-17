from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import Base, engine
from app.api import trips, predictions, models

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Uber ML Analytics API", version="1.0.0")

app.add_middleware(CORSMiddleware, allow_origins=["*"],
                   allow_methods=["*"], allow_headers=["*"])

app.include_router(trips.router, prefix="/api/v1")
app.include_router(predictions.router, prefix="/api/v1")
app.include_router(models.router, prefix="/api/v1")

@app.get("/health")
def health():
    return {"status": "ok"}
