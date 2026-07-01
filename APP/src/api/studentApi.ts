import { httpClient } from './httpClient';
import type { GradeResponse } from '@/types';

export const getStudentGrades = async (
  studentId: number,
): Promise<GradeResponse> => {

  const response = await httpClient.get<GradeResponse>(`/students/${studentId}/grades`);
  return response.data;

};
