"""
FastAPI Backend for CyberSec Odyssey Web Platform
"""

from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import uvicorn

from app.database import engine, get_db
from app.models import user, progress, exercise
from app.routes import auth, progress as progress_route, exercises, tools

# Create tables
user.Base.metadata.create_all(bind=engine)
progress.Base.metadata.create_all(bind=engine)
exercise.Base.metadata.create_all(bind=engine)

app = FastAPI(title="CyberSec Odyssey API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(progress_route.router, prefix="/api/progress", tags=["progress"])
app.include_router(exercises.router, prefix="/api/exercises", tags=["exercises"])
app.include_router(tools.router, prefix="/api/tools", tags=["tools"])

@app.get("/")
async def root():
    return {"message": "CyberSec Odyssey API", "version": "1.0.0"}

@app.get("/api/health")
async def health():
    return {"status": "healthy"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)

