
#Application Settings & Configuration.
#Similar to config modules in Express.js (e.g., config/default.js).


class Settings:
    PROJECT_NAME: str = "Admin Notification Management System"
    API_V1_PREFIX: str = "/api/v1"
    CORS_ORIGINS: list = ["*"]
    VERSION: str = "1.0.0"

settings = Settings()
