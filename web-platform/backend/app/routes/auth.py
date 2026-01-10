"""Authentication routes"""

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import user
import hashlib

router = APIRouter()
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

def hash_password(password: str) -> str:
    """Hash password (simple implementation - use bcrypt in production)"""
    return hashlib.sha256(password.encode()).hexdigest()

from pydantic import BaseModel

class UserRegister(BaseModel):
    username: str
    email: str
    password: str

@router.post("/register")
async def register(user_data: UserRegister, db: Session = Depends(get_db)):
    """Register new user"""
    # Check if user exists
    db_user = db.query(user.User).filter(user.User.username == user_data.username).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Username already registered")
    
    # Check if email exists
    db_user = db.query(user.User).filter(user.User.email == user_data.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create new user
    db_user = user.User(
        username=user_data.username,
        email=user_data.email,
        password_hash=hash_password(user_data.password)
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    
    return {"message": "User created successfully", "user_id": db_user.id}

@router.post("/login")
async def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    """Login user"""
    db_user = db.query(user.User).filter(user.User.username == form_data.username).first()
    if not db_user or db_user.password_hash != hash_password(form_data.password):
        raise HTTPException(status_code=401, detail="Incorrect username or password")
    
    # In production, return JWT token
    return {"access_token": "fake_token", "token_type": "bearer"}

