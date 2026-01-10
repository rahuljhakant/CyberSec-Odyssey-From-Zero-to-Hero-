"""Progress tracking routes"""

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from datetime import datetime
from app.database import get_db
from app.models import progress

router = APIRouter()

class ProgressUpdate(BaseModel):
    user_id: int
    exercise_id: str
    status: str
    notes: str = None

@router.get("/")
async def get_progress(user_id: int, db: Session = Depends(get_db)):
    """Get user progress"""
    progress_records = db.query(progress.Progress).filter(
        progress.Progress.user_id == user_id
    ).all()
    return [{"id": p.id, "exercise_id": p.exercise_id, "status": p.status, 
             "started_at": str(p.started_at) if p.started_at else None,
             "completed_at": str(p.completed_at) if p.completed_at else None,
             "time_spent": p.time_spent, "notes": p.notes} for p in progress_records]

@router.post("/")
async def update_progress(progress_data: ProgressUpdate, db: Session = Depends(get_db)):
    """Update progress"""
    # Check if progress record exists
    existing = db.query(progress.Progress).filter(
        progress.Progress.user_id == progress_data.user_id,
        progress.Progress.exercise_id == progress_data.exercise_id
    ).first()
    
    if existing:
        existing.status = progress_data.status
        if progress_data.status == 'completed':
            existing.completed_at = datetime.now()
        if progress_data.notes:
            existing.notes = progress_data.notes
    else:
        new_progress = progress.Progress(
            user_id=progress_data.user_id,
            exercise_id=progress_data.exercise_id,
            status=progress_data.status,
            started_at=datetime.now(),
            notes=progress_data.notes
        )
        db.add(new_progress)
    
    db.commit()
    return {"message": "Progress updated successfully"}

