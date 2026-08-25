import { create } from 'zustand';

interface RowSelectStore {
    resetFn: (() => void) | null;
    registerReset: (fn: () => void) => void;
    triggerReset: () => void;
}

export const useRowSelectStore = create<RowSelectStore>((set, get) => ({
    resetFn: null,
    registerReset: (fn) => set({ resetFn: fn }),
    triggerReset: () => get().resetFn?.(),
}));