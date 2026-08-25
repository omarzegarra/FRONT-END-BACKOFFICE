import { create } from "zustand";

interface State {
  individualId: number | null;
  loteId: number | null;
  eliminacionId: number | null;
  openIndividual: (id: number) => void;
  closeIndividual: () => void;
  openLote: (id: number) => void;
  closeLote: () => void;
  openEliminacion: (id: number) => void;
  closeEliminacion: () => void;
}

export const useApprovalModalState = create<State>((set) => ({
  individualId: null,
  loteId: null,
  eliminacionId: null,
  openIndividual: (id) => set({ individualId: id }),
  closeIndividual: () => set({ individualId: null }),
  openLote: (id) => set({ loteId: id }),
  closeLote: () => set({ loteId: null }),
  openEliminacion: (id) => set({ eliminacionId: id }),
  closeEliminacion: () => set({ eliminacionId: null }),
}));
