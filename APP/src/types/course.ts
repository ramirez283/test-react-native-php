import type { Activity } from './activity';

export interface Course {
  id: number;
  name: string;
  average: number;
  activities: Activity[];
}
