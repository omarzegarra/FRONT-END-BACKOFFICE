import { create } from "zustand"
import { ICapitalClientResponse } from "../interfaces/client-fundexp.interface"
import { OperationPendingCapitalSchema } from "../schema/client-fundexp.schema"

export interface IOperationCardComputedData {
    opeInfoPendingCapital?: ICapitalClientResponse | null;
    isWithdrawalOperation: boolean;
    initialAmount: number | null;
}

interface State {
    operationsFormValues: OperationPendingCapitalSchema[];
    operationCardsData: Record<number, IOperationCardComputedData>;
}

interface Actions {
    setOperationsFormValues: (values: OperationPendingCapitalSchema[]) => void;
    setOperationCardData: (index: number, data: IOperationCardComputedData) => void;
    resetStore: () => void;
}

const INITIAL_STATE: State = {
    operationsFormValues: [],
    operationCardsData: {},
};

export const usePendingCapitalStore = create<State & Actions>()((set) => ({
    ...INITIAL_STATE,

    setOperationsFormValues: (values) => set({ operationsFormValues: values }),

    setOperationCardData: (index, data) =>
        set((state) => ({
            operationCardsData: { ...state.operationCardsData, [index]: data },
        })),

    resetStore: () => set({ ...INITIAL_STATE }),
}));
