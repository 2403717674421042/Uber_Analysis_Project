from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str = "sqlite:///./uber.db"
    MODEL_PATH: str = "models/"

    class Config:
        env_file = ".env"

settings = Settings()
