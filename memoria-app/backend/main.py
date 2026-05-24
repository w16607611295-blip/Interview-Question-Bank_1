from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from typing import List, Dict
from database import get_db, init_db, Job, Flashcard
import schemas

app = FastAPI(title="Memoria API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup():
    init_db()

@app.get("/")
def root():
    return {"message": "Welcome to Memoria API"}

@app.get("/jobs", response_model=List[schemas.Job])
def get_jobs(db: Session = Depends(get_db)):
    jobs = db.query(Job).all()
    return jobs

@app.get("/jobs/{job_id}", response_model=schemas.Job)
def get_job(job_id: int, db: Session = Depends(get_db)):
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return job

@app.post("/jobs", response_model=schemas.Job)
def create_job(job: schemas.JobCreate, db: Session = Depends(get_db)):
    try:
        db_job = Job(name=job.name)
        db.add(db_job)
        db.commit()
        db.refresh(db_job)
        return db_job
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=400, detail="Job name already exists")

@app.put("/jobs/{job_id}", response_model=schemas.Job)
def update_job(job_id: int, job_update: schemas.JobUpdate, db: Session = Depends(get_db)):
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    if job_update.name != job.name:
        existing = db.query(Job).filter(Job.name == job_update.name).first()
        if existing:
            raise HTTPException(status_code=400, detail="Job name already exists")
    
    job.name = job_update.name
    db.commit()
    db.refresh(job)
    return job

@app.delete("/jobs/{job_id}")
def delete_job(job_id: int, db: Session = Depends(get_db)):
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    db.delete(job)
    db.commit()
    return {"message": "Job deleted successfully"}

@app.get("/jobs/{job_id}/flashcards", response_model=List[schemas.Flashcard])
def get_flashcards(job_id: int, db: Session = Depends(get_db)):
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    flashcards = db.query(Flashcard).filter(Flashcard.job_id == job_id).order_by(Flashcard.created_at.desc()).all()
    return flashcards

@app.post("/jobs/{job_id}/flashcards", response_model=schemas.Flashcard)
def create_flashcard(job_id: int, flashcard: schemas.FlashcardCreate, db: Session = Depends(get_db)):
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    db_flashcard = Flashcard(
        question=flashcard.question,
        framework=flashcard.framework,
        answer=flashcard.answer,
        mastery=flashcard.mastery,
        job_id=job_id
    )
    db.add(db_flashcard)
    db.commit()
    db.refresh(db_flashcard)
    return db_flashcard

@app.put("/flashcards/{flashcard_id}", response_model=schemas.Flashcard)
def update_flashcard(flashcard_id: int, flashcard_update: schemas.FlashcardUpdate, db: Session = Depends(get_db)):
    flashcard = db.query(Flashcard).filter(Flashcard.id == flashcard_id).first()
    if not flashcard:
        raise HTTPException(status_code=404, detail="Flashcard not found")
    
    update_data = flashcard_update.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(flashcard, key, value)
    
    db.commit()
    db.refresh(flashcard)
    return flashcard

@app.delete("/flashcards/{flashcard_id}")
def delete_flashcard(flashcard_id: int, db: Session = Depends(get_db)):
    flashcard = db.query(Flashcard).filter(Flashcard.id == flashcard_id).first()
    if not flashcard:
        raise HTTPException(status_code=404, detail="Flashcard not found")
    
    db.delete(flashcard)
    db.commit()
    return {"message": "Flashcard deleted successfully"}

@app.get("/all-data", response_model=Dict[str, List[schemas.Flashcard]])
def get_all_data(db: Session = Depends(get_db)):
    jobs = db.query(Job).all()
    result = {}
    
    for job in jobs:
        flashcards = db.query(Flashcard).filter(Flashcard.job_id == job.id).order_by(Flashcard.created_at.desc()).all()
        result[job.name] = flashcards
    
    return result
