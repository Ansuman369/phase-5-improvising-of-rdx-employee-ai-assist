import { create } from 'zustand';
import { AppPhase, DepartmentId } from '../types';

interface AppState {
  phase: AppPhase;
  selectedDepartment: DepartmentId | null;
  userName: string;
  focusedView: string | null;
  
  // Actions
  setPhase: (phase: AppPhase) => void;
  selectDepartment: (dept: DepartmentId) => void;
  setUserName: (name: string) => void;
  setFocusedView: (view: string | null) => void;
  reset: () => void;
}

export const useStore = create<AppState>((set) => ({
  phase: AppPhase.LANDING,
  selectedDepartment: null,
  userName: '',
  focusedView: null,

  setPhase: (phase) => set({ phase, focusedView: null }),
  selectDepartment: (dept) => set({ selectedDepartment: dept }),
  setUserName: (name) => set({ userName: name }),
  setFocusedView: (view) => set({ focusedView: view }),
  reset: () => set({ phase: AppPhase.LANDING, selectedDepartment: null, userName: '', focusedView: null }),
}));