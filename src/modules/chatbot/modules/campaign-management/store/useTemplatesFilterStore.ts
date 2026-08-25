import { create } from 'zustand';

export interface TemplatesFilters {
  search: string;
  estado: string;
  categoria: string;
}

const EMPTY_FILTERS: TemplatesFilters = { search: '', estado: '', categoria: '' };

interface State {
  filters: TemplatesFilters;
  setFilters: (f: TemplatesFilters) => void;
  resetFilters: () => void;
}

export const useTemplatesFilterStore = create<State>()((set) => ({
  filters: EMPTY_FILTERS,
  setFilters: (filters) => set({ filters }),
  resetFilters: () => set({ filters: EMPTY_FILTERS }),
}));
