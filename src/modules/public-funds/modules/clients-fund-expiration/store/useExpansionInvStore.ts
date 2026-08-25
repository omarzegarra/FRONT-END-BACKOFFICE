import { create } from "zustand"
import { ICapitalClientResponse } from "../interfaces/client-fundexp.interface"
import { IFundExpAccountsResponse, IOptionsCommercialResponse } from "../../adm-fund-expiration/interfaces/fund-expiration.interface"
import { OperationExpansionInvSchema } from "../schema/client-fundexp.schema"

export interface IOperationCardComputedData {
    opeInfoExpansion?: ICapitalClientResponse | null;
    isWithdrawalOperation: boolean;
    initialAmount: number | null;
}

interface State {
    operationsFormValues: OperationExpansionInvSchema[];
    operationCardsData: Record<number, IOperationCardComputedData>;
}

interface Actions {
    setOperationsFormValues: (values: OperationExpansionInvSchema[]) => void;
    setOperationCardData: (index: number, data: IOperationCardComputedData) => void;
    resetStore: () => void;
}

const INITIAL_STATE: State = {
    operationsFormValues: [],
    operationCardsData: {},
};

export const useExpansionInvStore = create<State & Actions>()((set) => ({
    ...INITIAL_STATE,

    setOperationsFormValues: (values) => set({ operationsFormValues: values }),

    setOperationCardData: (index, data) =>
        set((state) => ({
            operationCardsData: { ...state.operationCardsData, [index]: data },
        })),

    resetStore: () => set({ ...INITIAL_STATE }),
}));
