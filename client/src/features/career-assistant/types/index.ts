export type Tone = 'formal' | 'confident' | 'concise';

export type GenerateRequest = {
  job_title: string;
  company_name: string;
  tone: Tone;
  resume_text: string;
  job_description: string;
};

export type SkillsMatch = {
  matched_skills: string[];
  missing_skills: string[];
  summary: string;
};

export type InterviewPrep = {
  likely_questions: string[];
  talking_points: string[];
};

export type GenerateResponse = {
  cover_letter: string;
  improved_bullets: string[];
  skills_match: SkillsMatch;
  interview_prep: InterviewPrep;
  keyword_gaps: string[];
};
