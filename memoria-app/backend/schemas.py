from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class FlashcardBase(BaseModel):
    question: str
    framework: str
    answer: str = ""
    mastery: str = "untested"

class FlashcardCreate(FlashcardBase):
    pass

class FlashcardUpdate(BaseModel):
    question: Optional[str] = None
    framework: Optional[str] = None
    answer: Optional[str] = None
    mastery: Optional[str] = None

class Flashcard(FlashcardBase):
    id: int
    job_id: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

class JobBase(BaseModel):
    name: str

class JobCreate(JobBase):
    pass

class JobUpdate(JobBase):
    pass

class Job(JobBase):
    id: int
    created_at: datetime
    flashcards: List[Flashcard] = []
    
    class Config:
        from_attributes = True
