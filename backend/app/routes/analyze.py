from fastapi import APIRouter, UploadFile, File, Form
import os
import shutil

from app.services.pdf_service import extract_text
from app.services.groq_service import analyze_resume

router = APIRouter(prefix="/api", tags=["Resume Analyzer"])

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.post("/analyze")
async def analyze(
    resume: UploadFile = File(...),
    job_description: str = Form(...)
):
    file_path = os.path.join(UPLOAD_DIR, resume.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(resume.file, buffer)

    resume_text = extract_text(file_path)

    result = analyze_resume(
        resume_text,
        job_description
    )

    return result