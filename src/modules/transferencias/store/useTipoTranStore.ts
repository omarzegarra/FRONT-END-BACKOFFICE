import { create } from "zustand";

export enum TipoTranEnum {
    TODOS = 0,
    RETIRO = 2,
    DEPOSITO = 1,
}

interface TipoTranState {
    tipoTran: TipoTranEnum;
    setTipoTran: (tipoTran: TipoTranEnum) => void;
}

const useTipoTranStore = create<TipoTranState>((set) => ({
    tipoTran: TipoTranEnum.TODOS,
    setTipoTran: (tipoTran) => set({ tipoTran }),
}));

export default useTipoTranStore;