import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  applicationSchema,
  type ApplicationFormValues,
} from '../schemas/applicationSchema';

type ApplicationFormProps = {
  onSubmit: (values: ApplicationFormValues) => void;
  isLoading?: boolean;
};

export default function ApplicationForm({
  onSubmit,
  isLoading = false,
}: ApplicationFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      job_title: '',
      company_name: '',
      tone: 'confident',
      resume_text: '',
      job_description: '',
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='application-form'>
      <div>
        <label htmlFor='job_title'>Job Title</label>
        <input id='job_title' {...register('job_title')} />
        {errors.job_title && <p>{errors.job_title.message}</p>}
      </div>

      <div>
        <label htmlFor='company_name'>Company Name</label>
        <input id='company_name' {...register('company_name')} />
        {errors.company_name && <p>{errors.company_name.message}</p>}
      </div>

      <div>
        <label htmlFor='tone'>Tone</label>
        <select id='tone' {...register('tone')}>
          <option value='formal'>Formal</option>
          <option value='confident'>Confident</option>
          <option value='concise'>Concise</option>
        </select>
      </div>

      <div>
        <label htmlFor='resume_text'>Resume Text</label>
        <textarea id='resume_text' rows={10} {...register('resume_text')} />
        {errors.resume_text && <p>{errors.resume_text.message}</p>}
      </div>

      <div>
        <label htmlFor='job_description'>Job Description</label>
        <textarea
          id='job_description'
          rows={10}
          {...register('job_description')}
        />
        {errors.job_description && <p>{errors.job_description.message}</p>}
      </div>

      <button type='submit' disabled={isLoading}>
        {isLoading ? 'Generating...' : 'Generate Materials'}
      </button>
    </form>
  );
}
