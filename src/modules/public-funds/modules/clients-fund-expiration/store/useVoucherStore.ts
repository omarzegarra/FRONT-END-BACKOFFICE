import { create } from "zustand"
import { IDeposit } from "../interfaces/client-fundexp.interface"

interface State {
    deposits: IDeposit[];
}

interface Actions {
    pushDeposit: (id: number) => void;
    unbindDeposit: (id: number) => void;
    unDeleteDeposit: (id: number) => void;
    resetDeposits: () => void;
}

const INITIAL_STATE: State = {
    deposits: [],
};

export const useVoucherStore = create<State & Actions>()((set) => ({
    ...INITIAL_STATE,

    pushDeposit: (id) =>
        set((state) => ({
            deposits: [...state.deposits, { id, bind: true }],
        })),

    unbindDeposit: (id) =>
        set((state) => ({
            deposits: state.deposits.map((d) => d.id === id ? { ...d, bind: false } : d),
        })),

    unDeleteDeposit: (id) =>
        set((state) => ({
            deposits: state.deposits.map((d) => d.id === id ? { ...d, noDelete: true } : d),
        })),

    resetDeposits: () => set({ deposits: [] }),
}));
