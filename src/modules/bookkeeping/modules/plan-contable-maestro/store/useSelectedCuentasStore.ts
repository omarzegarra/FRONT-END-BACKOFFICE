import { create } from "zustand";

export interface ICuentaSeleccionada {
    id: number;
    cuenta: string;
    nombreCuenta: string;
    estado: string;
}

interface State {
    cuentasSeleccionadas: ICuentaSeleccionada[];
}

interface Actions {
    setCuentasSeleccionadas: (cuentas: ICuentaSeleccionada[]) => void;
    resetCuentasSeleccionadas: () => void;
}

export const useSelectedCuentasStore = create<State & Actions>()((set) => ({
    cuentasSeleccionadas: [],
    setCuentasSeleccionadas: (cuentas) => set({ cuentasSeleccionadas: cuentas }),
    resetCuentasSeleccionadas: () => set({ cuentasSeleccionadas: [] }),
}));