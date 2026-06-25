import { create } from 'zustand';

type SessionState = {
  userId: string | null;
  role: 'CANDIDATE' | 'INTERVIEWER' | null;
  setSession: (userId: string, role: 'CANDIDATE' | 'INTERVIEWER') => void;
};

export const useSessionStore = create<SessionState>((set) => ({
  userId: null,
  role: null,
  setSession: (userId, role) => set({ userId, role })
}));
