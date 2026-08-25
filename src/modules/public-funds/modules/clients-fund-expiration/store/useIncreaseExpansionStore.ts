import { create } from "zustand"
import { ICapitalClientResponse } from "../interfaces/client-fundexp.interface"
import { OperationIncreaseExpansionSchema } from "../schema/client-fundexp.schema"

export interface IOperationCardComputedData {
    opeInfoIncreaseExpansion?: ICapitalClientResponse | null;
    isWithdrawalOperation: boolean;
    initialAmount: number | null;
}

interface State {
    operationsFormValues: OperationIncreaseExpansionSchema[];
    operationCardsData: Record<number, IOperationCardComputedData>;
}

interface Actions {
    setOperationsFormValues: (values: OperationIncreaseExpansionSchema[]) => void;
    setOperationCardData: (index: number, data: IOperationCardComputedData) => void;
    resetStore: () => void;
}

const INITIAL_STATE: State = {
    operationsFormValues: [],
    operationCardsData: {},
};

export const useIncreaseExpansionStore = create<State & Actions>()((set) => ({
    ...INITIAL_STATE,

    setOperationsFormValues: (values) => set({ operationsFormValues: values }),

    setOperationCardData: (index, data) =>
        set((state) => ({
            operationCardsData: { ...state.operationCardsData, [index]: data },
        })),

    resetStore: () => set({ ...INITIAL_STATE }),
}));
