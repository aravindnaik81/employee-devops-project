from pathlib import Path

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

from app.database import Base, engine
from app.routes.employees import router as employee_router


# =========================================
# FASTAPI APPLICATION
# =========================================

app = FastAPI(
    title="Employee CRUD DevOps Project",
    description="Employee management CRUD API",
    version="1.0.0"
)


# =========================================
# DATABASE TABLE CREATION
# =========================================

Base.metadata.create_all(bind=engine)


# =========================================
# HEALTH CHECK
# =========================================

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "Employee CRUD API"
    }


# =========================================
# API ROUTES
# =========================================

app.include_router(employee_router)


# =========================================
# FRONTEND
# =========================================

BASE_DIR = Path(__file__).resolve().parent.parent

FRONTEND_DIR = BASE_DIR / "frontend"


app.mount(
    "/",
    StaticFiles(
        directory=FRONTEND_DIR,
        html=True
    ),
    name="frontend"
)