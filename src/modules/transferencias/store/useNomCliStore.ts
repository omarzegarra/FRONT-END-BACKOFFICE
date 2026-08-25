import { create } from "zustand";

interface FiltroNomCliState {
    filtroCliente?: string;
    setFiltroCliente: (filtro: string) => void;
    resetFiltroCliente: () => void;
}

const useFiltroNomCliStore = create<FiltroNomCliState>((set) => ({
    filtroCliente: null,
    setFiltroCliente: (filtro) => set({ filtroCliente: filtro }),
    resetFiltroCliente: () => set({ filtroCliente: null }),
}));

export default useFiltroNomCliStore;
