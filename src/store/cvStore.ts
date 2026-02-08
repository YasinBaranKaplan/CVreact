import { create } from 'zustand';
import { CV } from '../types';

interface CVStore {
  cvs: CV[];
  currentCV: CV | null;
  setCVs: (cvs: CV[]) => void;
  addCV: (cv: CV) => void;
  setCurrentCV: (cv: CV | null) => void;
  removeCV: (id: string) => void;
}

export const useCVStore = create<CVStore>((set) => ({
  cvs: [],
  currentCV: null,
  setCVs: (cvs) => set({ cvs }),
  addCV: (cv) => set((state) => ({ cvs: [...state.cvs, cv] })),
  setCurrentCV: (cv) => set({ currentCV: cv }),
  removeCV: (id) => set((state) => ({
    cvs: state.cvs.filter((cv) => cv.id !== id),
    currentCV: state.currentCV?.id === id ? null : state.currentCV,
  })),
}));

