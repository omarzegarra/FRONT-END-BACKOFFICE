import { create } from "zustand";

type RowSelectState = {
  selectedAssets: string[];
  toggleSelectAsset: (assetId: string) => void;
  clearSelectedAssets: () => void;
  setSelectedAssets: (ids: string[]) => void;
  hasSelection: () => boolean;
};

export const useRowSelectStore = create<RowSelectState>((set, get) => ({
  selectedAssets: [],
  toggleSelectAsset: (assetId: string) =>
    set((state) => {
      const exists = state.selectedAssets.includes(assetId);
      return {
        selectedAssets: exists
          ? state.selectedAssets.filter((id) => id !== assetId)
          : [...state.selectedAssets, assetId],
      };
    }),
  clearSelectedAssets: () => set({ selectedAssets: [] }),
  setSelectedAssets: (ids: string[]) => set({ selectedAssets: ids }),
  hasSelection: () => get().selectedAssets.length > 0,
}));