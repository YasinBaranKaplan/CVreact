import { create } from 'zustand';
import { Analysis, MatchResult } from '../types';

interface AnalysisStore {
  analysis: Analysis | null;
  matchResults: MatchResult[];
  setAnalysis: (analysis: Analysis) => void;
  setMatchResults: (results: MatchResult[]) => void;
  addMatchResult: (result: MatchResult) => void;
  clearAnalysis: () => void;
}

export const useAnalysisStore = create<AnalysisStore>((set) => ({
  analysis: null,
  matchResults: [],
  setAnalysis: (analysis) => set({ analysis }),
  setMatchResults: (results) => set({ matchResults: results }),
  addMatchResult: (result) => set((state) => ({
    matchResults: [...state.matchResults, result],
  })),
  clearAnalysis: () => set({ analysis: null }),
}));

