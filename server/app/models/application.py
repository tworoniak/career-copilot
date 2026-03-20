from typing import List, Literal

from pydantic import BaseModel, Field

Tone = Literal["formal", "confident", "concise"]


class GenerateRequest(BaseModel):
    job_title: str = Field(..., min_length=2)
    company_name: str = Field(..., min_length=2)
    tone: Tone
    resume_text: str = Field(..., min_length=100)
    job_description: str = Field(..., min_length=100)


class SkillsMatch(BaseModel):
    matched_skills: List[str]
    missing_skills: List[str]
    summary: str


class InterviewPrep(BaseModel):
    likely_questions: List[str]
    talking_points: List[str]


class GenerateResponse(BaseModel):
    cover_letter: str
    improved_bullets: List[str]
    skills_match: SkillsMatch
    interview_prep: InterviewPrep
    keyword_gaps: List[str]