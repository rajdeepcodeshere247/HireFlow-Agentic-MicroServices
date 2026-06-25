import { atom, selector } from "recoil";

export interface CandidateProfile {
  id: string;
  name: string;
  score: number;
  skills: string[];
}

export const candidateListState = atom<CandidateProfile[]>({
  key: "candidateListState",
  default: [],
});

export const selectedCandidateIdState = atom<string | null>({
  key: "selectedCandidateIdState",
  default: null,
});

export const selectedCandidateSelector = selector({
  key: "selectedCandidateSelector",
  get: ({ get }) => {
    const list = get(candidateListState);
    const id = get(selectedCandidateIdState);
    if (!id) return null;
    return list.find((c) => c.id === id) || null;
  },
});
