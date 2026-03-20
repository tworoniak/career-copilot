import { z } from 'zod';

export const applicationSchema = z.object({
  job_title: z.string().min(2, 'Job title is required'),
  company_name: z.string().min(2, 'Company name is required'),
  tone: z.enum(['formal', 'confident', 'concise']),
  resume_text: z.string().min(100, 'Please paste more of your resume'),
  job_description: z.string().min(100, 'Please paste the job description'),
});

export type ApplicationFormValues = z.infer<typeof applicationSchema>;
