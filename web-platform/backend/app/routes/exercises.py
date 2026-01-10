"""Exercise routes"""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import exercise

router = APIRouter()

@router.get("/")
async def list_exercises(db: Session = Depends(get_db)):
    """List all exercises"""
    exercises = db.query(exercise.Exercise).all()
    return exercises

@router.get("/{exercise_id}")
async def get_exercise(exercise_id: int, db: Session = Depends(get_db)):
    """Get exercise details"""
    ex = db.query(exercise.Exercise).filter(exercise.Exercise.id == exercise_id).first()
    return ex

