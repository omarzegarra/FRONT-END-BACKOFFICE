import { create } from "zustand"
import { ICapitalClientResponse } from "../interfaces/client-fundexp.interface"
import { IFundExpAccountsResponse, IOptionsCommercialResponse } from "../../adm-fund-expiration/interfaces/fund-expiration.interface"
import { OperationRenovSafSchema } from "../schema/client-fundexp.schema"

export interface IOperationCardComputedData {
    opeInfoRenovationSaf?: ICapitalClientResponse | null;
    optionSelected: IOptionsCommercialResponse | null;
    bankAccount: IFundExpAccountsResponse | null;
    isWithdrawalOperation: boolean;
    initialAmount: number | null;
}

interface State {
    operationsFormValues: OperationRenovSafSchema[];
    operationCardsData: Record<number, IOperationCardComputedData>;
}

interface Actions {
    setOperationsFormValues: (values: OperationRenovSafSchema[]) => void;
    setOperationCardData: (index: number, data: IOperationCardComputedData) => void;
    resetStore: () => void;
}

const INITIAL_STATE: State = {
    operationsFormValues: [],
    operationCardsData: {},
};

export const useRenovationSafStore = create<State & Actions>()((set) => ({
    ...INITIAL_STATE,

    setOperationsFormValues: (values) => set({ operationsFormValues: values }),

    setOperationCardData: (index, data) =>
        set((state) => ({
            operationCardsData: { ...state.operationCardsData, [index]: data },
        })),

    resetStore: () => set({ ...INITIAL_STATE }),
}));
