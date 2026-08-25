import { create } from "zustand";
import { FILTERS_MOVIMIENTOS_CONTABLES_DEFAULT } from "../const";
import { MovimientosContablesSchema } from "../schema/movimientos-contables.schema";

const INITIAL_URL_PARAMS = {
    page: 1,
    size: 20
};

interface State {
    urlParams: {
        page: number;
        size: number;
    };
    bodyRequest: MovimientosContablesSchema;
}

interface Actions {
    setUrlParams: (data: Partial<State["urlParams"]>) => void;
    setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
    gotToPage: (page: number) => void;
    applyFilters: (data: MovimientosContablesSchema) => void;
    resetState: () => void;
}

export const useMovimientosContablesParams = create<State & Actions>()(
    (set) => ({
        urlParams: INITIAL_URL_PARAMS,
        bodyRequest: FILTERS_MOVIMIENTOS_CONTABLES_DEFAULT,

        setUrlParams: (newData) => {
            set((state) => ({
                urlParams: { ...state.urlParams, ...newData }
            }));
        },

        setBodyRequest: (newData) => {
            set((state) => ({
                bodyRequest: { ...state.bodyRequest, ...newData }
            }));
        },

        gotToPage: (page) => {
            set((state) => ({
                urlParams: { ...state.urlParams, page }
            }));
        },

        applyFilters: (data) => {
            set(() => ({
                bodyRequest: data,
                urlParams: { ...INITIAL_URL_PARAMS, page: 1 }
            }));
        },

        resetState: () => {
            set(() => ({
                urlParams: INITIAL_URL_PARAMS,
                bodyRequest: FILTERS_MOVIMIENTOS_CONTABLES_DEFAULT
            }))
        }
    })
)