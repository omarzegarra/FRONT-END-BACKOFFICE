import { create } from "zustand";

interface State {
  filterDetalladoCheck: string;
  filterResumidoCheck: string;
}

interface Actions {
  setFilterDetalladoCheck: (value: string) => void;
  setFilterResumidoCheck: (value: string) => void;
}

export const useFilterParamDiff = create<State & Actions>()(
  (set, get) => ({
    filterDetalladoCheck: "0",
    filterResumidoCheck: "0",
    setFilterDetalladoCheck: (value) => set({ filterDetalladoCheck: value }),
    setFilterResumidoCheck: (value) => set({ filterResumidoCheck: value })
  })
)