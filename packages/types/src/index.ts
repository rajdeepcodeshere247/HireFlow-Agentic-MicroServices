export type UserRole = 'CANDIDATE' | 'INTERVIEWER' | 'ADMIN';

export interface InterviewDto {
  id: string;
  candidateId: string;
  interviewerId: string;
  scheduledAt: string;
  status: 'SCHEDULED' | 'ONGOING' | 'COMPLETED';
}
