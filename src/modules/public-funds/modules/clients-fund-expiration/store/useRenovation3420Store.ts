import { create } from "zustand"
import { IFundDecisionAccountResponse } from "../../adm-fund-expiration/interfaces/fund-expiration.interface"
import { OperationRenovation3420Schema } from "../schema/client-fundexp.schema"

export interface IOperationCardComputedData {
    bankAccount: IFundDecisionAccountResponse | null;
    isWithdrawalOperation: boolean;
    initialAmount: number | null;
}

interface State {
    operationsFormValues: OperationRenovation3420Schema[];
    operationCardsData: Record<number, IOperationCardComputedData>;
}

interface Actions {
    setOperationsFormValues: (values: OperationRenovation3420Schema[]) => void;
    setOperationCardData: (index: number, data: IOperationCardComputedData) => void;
    resetStore: () => void;
}

const INITIAL_STATE: State = {
    operationsFormValues: [],
    operationCardsData: {},
};

export const useRenovation3420Store = create<State & Actions>()((set) => ({
    ...INITIAL_STATE,

    setOperationsFormValues: (values) => set({ operationsFormValues: values }),

    setOperationCardData: (index, data) =>
        set((state) => ({
            operationCardsData: { ...state.operationCardsData, [index]: data },
        })),

    resetStore: () => set({ ...INITIAL_STATE }),
}));
