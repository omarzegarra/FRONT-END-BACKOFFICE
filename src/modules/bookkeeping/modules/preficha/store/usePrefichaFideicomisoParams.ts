import { create } from "zustand";
import { FilterPrefichaFideicomisoSchema } from "../schema/filter-preficha-fideicomiso.schema";
import { INITIAL_VALUES_URL_PARAMS } from "modules/values/consts";
import { FILTERS_PREFICHA_FIDEICOMISO_DEFAUL } from "../const";

interface State {
    urlParams: {
        page: number;
        size: number;
    };
    bodyRequest: FilterPrefichaFideicomisoSchema
}

interface Actions {
    setUrlParams: (data: Partial<State["urlParams"]>) => void;
    setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
    resetState: () => void;
}

export const usePrefichaFideicomisoParams = create<State & Actions>()(
    (set, get) => ({
        urlParams: {
            ...INITIAL_VALUES_URL_PARAMS
        },
        bodyRequest: {
            ...FILTERS_PREFICHA_FIDEICOMISO_DEFAUL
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
                bodyRequest: FILTERS_PREFICHA_FIDEICOMISO_DEFAUL,
            }));
        },
    })
)