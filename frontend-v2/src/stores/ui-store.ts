import { create } from 'zustand';

interface UIState {
  isFirstTime: boolean;
  isSameUser: boolean;
  isEditMode: boolean;
}

interface UIActions {
  setFirstTime: (value: boolean) => void;
  setSameUser: (value: boolean) => void;
  setEditMode: (value: boolean) => void;
}

export const useUIStore = create<UIState & UIActions>((set) => ({
  isFirstTime: false,
  isSameUser: false,
  isEditMode: false,

  setFirstTime: (value) => set({ isFirstTime: value }),
  setSameUser: (value) => set({ isSameUser: value }),
  setEditMode: (value) => set({ isEditMode: value }),
}));
