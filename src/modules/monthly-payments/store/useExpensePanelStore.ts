import { create } from "zustand";
import { IExpensePanelRow } from "../interface/monthly-payments-ui.interface";
import { DEFAULT_PAGE_SIZE } from "../const";

interface ExpensePanelFilters {
  fechaRegistro: string; // ISO yyyy-MM-dd o ""
  codFondo: string; // value del combo ("" = TODOS)
  bancoCargo: string;
  codTrx: string;
  observaciones: string; // "" | "CON" | "SIN"
}

const INITIAL_FILTERS: ExpensePanelFilters = {
  fechaRegistro: "",
  codFondo: "",
  bancoCargo: "",
  codTrx: "",
  observaciones: "",
};

interface State {
  filters: ExpensePanelFilters;
  // Filas completas cargadas (Api 2). Sobre estas se pagina en el frontend.
  rows: IExpensePanelRow[];
  page: number;
  size: number; // -1 = Todos
}

interface Actions {
  setFilters: (data: Partial<ExpensePanelFilters>) => void;
  resetFilters: () => void;
  setRows: (rows: IExpensePanelRow[]) => void;
  clearRows: () => void;
  setPage: (page: number) => void;
  setSize: (size: number) => void;
  resetAll: () => void;
}

export const useExpensePanelStore = create<State & Actions>()((set, get) => ({
  filters: { ...INITIAL_FILTERS },
  rows: [],
  page: 1,
  size: DEFAULT_PAGE_SIZE,

  setFilters: (data) =>
    set(() => ({ filters: { ...get().filters, ...data } })),

  resetFilters: () => set(() => ({ filters: { ...INITIAL_FILTERS } })),

  setRows: (rows) => set(() => ({ rows, page: 1 })),

  clearRows: () => set(() => ({ rows: [], page: 1 })),

  setPage: (page) => set(() => ({ page })),

  setSize: (size) => set(() => ({ size, page: 1 })),

  resetAll: () =>
    set(() => ({
      filters: { ...INITIAL_FILTERS },
      rows: [],
      page: 1,
      size: DEFAULT_PAGE_SIZE,
    })),
}));
