import { create } from "zustand"
import { OperationWithdrawalSchema } from "../schema/client-fundexp.schema"

interface State {
    operationsFormValues: OperationWithdrawalSchema[];
}

interface Actions {
    setOperationsFormValues: (values: OperationWithdrawalSchema[]) => void;
    resetStore: () => void;
}

const INITIAL_STATE: State = {
    operationsFormValues: [],
};

export const useWithdrawalStore = create<State & Actions>()((set) => ({
    ...INITIAL_STATE,

    setOperationsFormValues: (values) => set({ operationsFormValues: values }),

    resetStore: () => set({ ...INITIAL_STATE }),
}));
