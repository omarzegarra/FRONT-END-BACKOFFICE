import { create } from "zustand";

interface ImportantFactsRefreshState {
  refreshToken: number;
  requestRefresh: () => void;
}

export const useImportantFactsRefreshStore = create<ImportantFactsRefreshState>((set) => ({
  refreshToken: 0,
  requestRefresh: () => set((state) => ({ refreshToken: state.refreshToken + 1 })),
}));
