import { create } from "zustand";

export interface AccountingCloseSelectionStore<T = any> {
  selectRow: T[];
  setSelectRow: (rows: T[]) => void;
  resetSelectRow: () => void;
}

export const useAccountingCloseSelection = create<AccountingCloseSelectionStore>((set) => ({
  selectRow: [],
  setSelectRow: (rows) => set({ selectRow: rows }),
  resetSelectRow: () => set({ selectRow: [] }),
}));