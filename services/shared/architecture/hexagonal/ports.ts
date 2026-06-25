// Port: Driving (Primary) Interface - Use Cases
export interface CandidateUseCase {
  retrieveProfile(id: string): Promise<CandidateProfile>;
  submitEvaluation(id: string, scoring: number): Promise<void>;
}

// Port: Driven (Secondary) Interface - Adapters for Database access
export interface CandidateRepositoryPort {
  findById(id: string): Promise<CandidateProfile | null>;
  save(profile: CandidateProfile): Promise<void>;
}

// Port: Driven (Secondary) Interface - Adapters for AI Scoring Service
export interface AIScoringPort {
  calculateScore(resumeText: string): Promise<number>;
}

export interface CandidateProfile {
  id: string;
  fullName: string;
  email: string;
  resumeUrl: string;
  atsScore: number;
}
