import { create } from 'zustand';

export interface ProspectosFilters {
  nombre: string;
  telefono: string;
  origen: string;
  recibirChatbot: string;
  contactado: string;
  fechaDesde: string;
  fechaHasta: string;
}

const EMPTY_FILTERS: ProspectosFilters = {
  nombre: '',
  telefono: '',
  origen: '',
  recibirChatbot: '',
  contactado: '',
  fechaDesde: '',
  fechaHasta: '',
};

interface State {
  filters: ProspectosFilters;
  page: number;
  setFilters: (f: ProspectosFilters) => void;
  resetFilters: () => void;
  setPage: (p: number) => void;
  resetPage: () => void;
}

export const useProspectosFilterStore = create<State>()((set) => ({
  filters: EMPTY_FILTERS,
  page: 0,
  setFilters: (filters) => set({ filters }),
  resetFilters: () => set({ filters: EMPTY_FILTERS }),
  setPage: (page) => set({ page }),
  resetPage: () => set({ page: 0 }),
}));
