import { create } from 'zustand';

export interface CampaignFilters {
  nombre: string;
  estado: string;
  fechaEnvio: string;
}

const EMPTY_FILTERS: CampaignFilters = { nombre: '', estado: '', fechaEnvio: '' };

interface State {
  filters: CampaignFilters;
  setFilters: (f: CampaignFilters) => void;
  resetFilters: () => void;
}

export const useCampaignFilterStore = create<State>()((set) => ({
  filters: EMPTY_FILTERS,
  setFilters: (filters) => set({ filters }),
  resetFilters: () => set({ filters: EMPTY_FILTERS }),
}));
