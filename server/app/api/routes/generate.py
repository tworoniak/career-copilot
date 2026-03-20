from fastapi import APIRouter

from app.models.application import GenerateRequest, GenerateResponse

router = APIRouter(prefix="/api", tags=["generate"])


@router.post("/generate", response_model=GenerateResponse)
def generate_application_materials(payload: GenerateRequest):
    return GenerateResponse(
        cover_letter=(
            f"Dear Hiring Team at {payload.company_name},\n\n"
            f"I am excited to apply for the {payload.job_title} role. "
            f"My background aligns well with the needs of the position, and "
            f"I believe my experience can bring immediate value to your team.\n\n"
            f"Sincerely,\nYour Name"
        ),
        improved_bullets=[
            "Led development of responsive frontend features using React and TypeScript, improving maintainability and user experience.",
            "Collaborated with cross-functional teams to deliver production-ready features aligned with business goals.",
            "Integrated API-driven data flows and improved application performance through thoughtful state and component design.",
        ],
        skills_match={
            "matched_skills": [
                "React",
                "TypeScript",
                "API Integration",
                "UI Development",
            ],
            "missing_skills": [
                "Python",
                "FastAPI",
                "AI Prompt Engineering",
            ],
            "summary": (
                "The resume shows strong alignment with frontend engineering needs, "
                "especially in React, TypeScript, and product-focused UI development."
            ),
        },
        interview_prep={
            "likely_questions": [
                "How have you tailored frontend solutions to meet product goals?",
                "Can you describe a project where you integrated third-party APIs?",
                "How do you balance speed, maintainability, and user experience?",
            ],
            "talking_points": [
                "Emphasize experience building polished, production-ready React applications.",
                "Discuss collaboration with design, product, and backend stakeholders.",
                "Highlight transferable skills and adaptability when learning new tools.",
            ],
        },
        keyword_gaps=[
            "Python",
            "FastAPI",
            "LLM integration",
            "prompt engineering",
        ],
    )