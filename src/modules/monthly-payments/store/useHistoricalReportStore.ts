import { create } from "zustand";
import { DEFAULT_PAGE_SIZE } from "../const";

interface HistoricalFilters {
  fondo: string; // value del combo ("" = TODOS)
  moneda: string;
  estado: string; // "" | PROCESADO | NO PROCESADO
  periodo: string;
}

const INITIAL_FILTERS: HistoricalFilters = {
  fondo: "",
  moneda: "",
  estado: "",
  periodo: "",
};

interface State {
  filters: HistoricalFilters;
  // Filtros efectivamente aplicados (los que se enviaron al backend).
  appliedFilters: HistoricalFilters;
  page: number;
  size: number;
}

interface Actions {
  setFilters: (data: Partial<HistoricalFilters>) => void;
  applyFilters: () => void;
  resetFilters: () => void;
  setPage: (page: number) => void;
  setSize: (size: number) => void;
}

export const useHistoricalReportStore = create<State & Actions>()(
  (set, get) => ({
    filters: { ...INITIAL_FILTERS },
    appliedFilters: { ...INITIAL_FILTERS },
    page: 1,
    size: DEFAULT_PAGE_SIZE,

    setFilters: (data) =>
      set(() => ({ filters: { ...get().filters, ...data } })),

    applyFilters: () =>
      set(() => ({ appliedFilters: { ...get().filters }, page: 1 })),

    resetFilters: () =>
      set(() => ({
        filters: { ...INITIAL_FILTERS },
        appliedFilters: { ...INITIAL_FILTERS },
        page: 1,
      })),

    setPage: (page) => set(() => ({ page })),

    setSize: (size) => set(() => ({ size, page: 1 })),
  })
);
