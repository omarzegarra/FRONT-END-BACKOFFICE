import { create } from "zustand";

export enum MonedaEnum {
    TODOS = 0,
    SOLES = 1,
    DOLARES = 2,
}

interface MonedaState {
    moneda: MonedaEnum;
    setMoneda: (moneda: MonedaEnum) => void;
}

const useMonedaStore = create<MonedaState>((set) => ({
    moneda: MonedaEnum.TODOS,
    setMoneda: (moneda) => set({ moneda }),
}));

export default useMonedaStore;