import { ROUTES } from '@/constants';
import type { Course } from './course';

export type RootStackParamList = {
  [ROUTES.HOME]: undefined;
  [ROUTES.COURSE_DETAIL]: {
    course: Course;
  };
};
