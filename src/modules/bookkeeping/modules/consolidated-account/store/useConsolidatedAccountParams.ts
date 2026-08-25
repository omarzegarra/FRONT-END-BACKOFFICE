import { create } from "zustand";
import { ConsolidatedAccountSchema } from "../schema/consolidated-account.schema";
import { FILTERS_CONSOLIDATED_ACCOUNT_DEFAULT } from "../const";

const INITIAL_VALUES_URL_PARAMS = {
    page: 1,
    size: 5
};

interface State {
    urlParams: {
        page: number;
        size: number;
    };
    bodyRequest: ConsolidatedAccountSchema;
}

interface Actions {
    setUrlParams: (data: Partial<State["urlParams"]>) => void;
    setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
    resetState: () => void;
}

export const useConsolidatedAccountParams = create<State & Actions>()(
    (set, get) => ({
        urlParams: {
            ...INITIAL_VALUES_URL_PARAMS,
        },
        bodyRequest: {
            ...FILTERS_CONSOLIDATED_ACCOUNT_DEFAULT,
        },
        setUrlParams: (newData: Partial<State["urlParams"]>) => {
            const newInitialValues = { ...get().urlParams, ...newData };
            set(() => ({ ...get(), urlParams: newInitialValues }));
        },
        setBodyRequest: (newData: Partial<State["bodyRequest"]>) => {
            const newInitialValues = { ...get().bodyRequest, ...newData };
            set(() => ({ ...get(), bodyRequest: newInitialValues }));
        },
        resetState: () => {
            set(() => ({
                ...get(),
                urlParams: INITIAL_VALUES_URL_PARAMS,
                bodyRequest: FILTERS_CONSOLIDATED_ACCOUNT_DEFAULT
            }));
        },
    })
);