import axios from 'axios';

import type { GenerateRequest, GenerateResponse } from '../types';

export async function generateMaterials(
  payload: GenerateRequest,
): Promise<GenerateResponse> {
  const { data } = await axios.post<GenerateResponse>(
    'http://127.0.0.1:8000/api/generate',
    payload,
  );

  return data;
}
