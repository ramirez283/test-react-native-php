import type { Course } from './course';
import type { Student } from './student';

export interface GradeResponse {
  student: Student;
  courses: Course[];
  generalAverage: number;
}
