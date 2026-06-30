import { ROUTES } from '@/constants';

export type RootStackParamList = {
  [ROUTES.HOME]: undefined;
  [ROUTES.COURSE_DETAIL]: {
    courseId: number;
  };
};
