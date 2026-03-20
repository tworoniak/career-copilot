import type { GenerateResponse } from '../types';

type ResultsPanelProps = {
  result: GenerateResponse | null;
};

export default function ResultsPanel({ result }: ResultsPanelProps) {
  if (!result) {
    return (
      <div>
        <h2>Results</h2>
        <p>
          Paste your resume and a job description, then generate tailored
          application materials.
        </p>
      </div>
    );
  }

  return (
    <div>
      <section>
        <h2>Cover Letter</h2>
        <pre style={{ whiteSpace: 'pre-wrap' }}>{result.cover_letter}</pre>
      </section>

      <section>
        <h2>Improved Resume Bullets</h2>
        <ul>
          {result.improved_bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Skills Match</h2>
        <p>{result.skills_match.summary}</p>

        <h3>Matched Skills</h3>
        <ul>
          {result.skills_match.matched_skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>

        <h3>Missing Skills</h3>
        <ul>
          {result.skills_match.missing_skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Interview Prep</h2>

        <h3>Likely Questions</h3>
        <ul>
          {result.interview_prep.likely_questions.map((question) => (
            <li key={question}>{question}</li>
          ))}
        </ul>

        <h3>Talking Points</h3>
        <ul>
          {result.interview_prep.talking_points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Keyword Gaps</h2>
        <ul>
          {result.keyword_gaps.map((keyword) => (
            <li key={keyword}>{keyword}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
