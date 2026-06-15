export type InterviewSession = {
  id: string;
  date: string;

  technicalScore: number;
  communicationScore: number;
  readinessScore: number;

  questions: string[];
  answers: string[];

  strengths: string[];
  improvements: string[];
};