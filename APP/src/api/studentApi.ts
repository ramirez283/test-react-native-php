import { httpClient } from './httpClient';
import type { GradeResponse } from '@/types';

export const getStudentGrades = async (
  studentId: number,
): Promise<GradeResponse> => {
  void httpClient;
  void studentId;
  throw new Error('Not implemented');
};
