import os
import json
from dotenv import load_dotenv
from groq import Groq

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

MODEL = "llama-3.3-70b-versatile"


def analyze_resume(resume_text: str, job_description: str):
    prompt = f"""
You are an ATS Resume Reviewer.

Compare the resume against the job description.

Resume:
{resume_text}

Job Description:
{job_description}

Return ONLY valid JSON in this exact format:

{{
  "score": 85,
  "strengths": [
    "..."
  ],
  "missing_skills": [
    "..."
  ],
  "suggestions": [
    "..."
  ]
}}
"""

    response = client.chat.completions.create(
        model=MODEL,
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0.2,
    )

    content = response.choices[0].message.content

    # Remove markdown if Groq wraps JSON in ```json ... ```
    content = content.replace("```json", "").replace("```", "").strip()

    return json.loads(content)