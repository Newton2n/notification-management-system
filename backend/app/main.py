from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config.settings import settings
from app.routes import notification_routes, user_routes

# Initialize the FastAPI app with metadata from settings.
app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="Backend API demonstrating OOP Inheritance and Polymorphism across notification channels",
)

# Enable CORS so frontend clients from configured origins can call the API.
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get(f"{settings.API_V1_PREFIX}/health", tags=["Health"])
def health_check() -> dict[str, str]:
    # Lightweight health check for monitoring and deployment probes.
    return {
        "status": "healthy",
        "service": settings.PROJECT_NAME,
        "version": settings.VERSION,
    }


# Mount feature routers under the versioned API prefix.
app.include_router(
    user_routes.router,
    prefix=f"{settings.API_V1_PREFIX}/users",
    tags=["Users"],
)
app.include_router(
    notification_routes.router,
    prefix=settings.API_V1_PREFIX,
    tags=["Notifications"],
)