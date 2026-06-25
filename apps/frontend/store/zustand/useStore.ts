import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

interface InterviewSession {
  sessionId: string;
  interviewerId: string;
  candidateId: string;
  status: "idle" | "connecting" | "live" | "recording" | "completed";
  duration: number;
}

interface RecruitmentState {
  activeSession: InterviewSession | null;
  notificationCount: number;
  startSession: (candidateId: string, interviewerId: string) => void;
  endSession: () => void;
  incrementNotifications: () => void;
  resetNotifications: () => void;
}

export const useRecruitmentStore = create<RecruitmentState>()(
  devtools(
    persist(
      (set) => ({
        activeSession: null,
        notificationCount: 0,
        startSession: (candidateId, interviewerId) =>
          set({
            activeSession: {
              sessionId: Math.random().toString(36).substring(7),
              interviewerId,
              candidateId,
              status: "connecting",
              duration: 0,
            },
          }),
        endSession: () => set({ activeSession: null }),
        incrementNotifications: () =>
          set((state) => ({ notificationCount: state.notificationCount + 1 })),
        resetNotifications: () => set({ notificationCount: 0 }),
      }),
      { name: "recruitment-storage" }
    )
  )
);
