"""Exercise model"""

from sqlalchemy import Column, Integer, String, Text, ForeignKey
from app.database import Base

class Exercise(Base):
    __tablename__ = "exercises"
    
    id = Column(Integer, primary_key=True, index=True)
    phase_id = Column(String, index=True)
    name = Column(String)
    description = Column(Text)
    file_path = Column(String)
    difficulty = Column(String)
    estimated_time = Column(Integer)  # in minutes

