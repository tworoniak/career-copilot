import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';

import { generateMaterials } from '../features/career-assistant/api/generateMaterials';
import ApplicationForm from '../features/career-assistant/components/ApplicationForm';
import ResultsPanel from '../features/career-assistant/components/ResultsPanel';
import type { GenerateResponse } from '../features/career-assistant/types';
import type { ApplicationFormValues } from '../features/career-assistant/schemas/applicationSchema';

export default function WorkspacePage() {
  const [result, setResult] = useState<GenerateResponse | null>(null);

  const mutation = useMutation({
    mutationFn: generateMaterials,
    onSuccess: (data) => {
      setResult(data);
    },
  });

  const handleSubmit = (values: ApplicationFormValues) => {
    mutation.mutate(values);
  };

  return (
    <main style={{ padding: '2rem' }}>
      <h1>CareerCopilot AI</h1>
      <p>
        Paste your resume and a job description to generate tailored application
        materials.
      </p>

      {mutation.isError && (
        <p>
          Something went wrong while generating materials. Please try again.
        </p>
      )}

      <div
        style={{
          display: 'grid',
          gap: '2rem',
          gridTemplateColumns: '1fr 1fr',
          alignItems: 'start',
        }}
      >
        <ApplicationForm
          onSubmit={handleSubmit}
          isLoading={mutation.isPending}
        />

        <ResultsPanel result={result} />
      </div>
    </main>
  );
}
