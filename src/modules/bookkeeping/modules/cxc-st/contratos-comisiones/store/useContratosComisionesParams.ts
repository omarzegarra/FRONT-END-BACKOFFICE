import { create } from "zustand";
import { FILTERS_CONTRATOS_COMISIONES_DEFAULT } from "../const";
import { ContratosComisionesSchema } from "../schema/contratos-comisiones.schema";

const INITIAL_URL_PARAMS = {
    page: 1,
    size: 20
};

interface State {
    urlParams: {
        page: number;
        size: number;
    };
    bodyRequest: ContratosComisionesSchema;
}

interface Actions {
    setUrlParams: (data: Partial<State["urlParams"]>) => void;
    setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
    goToPage: (page: number) => void;
    applyFilters: (data: ContratosComisionesSchema) => void;
    resetState: () => void;
}

export const useContratosComisionesParams = create<State & Actions>()(
    (set) => ({
        urlParams: INITIAL_URL_PARAMS,
        bodyRequest: FILTERS_CONTRATOS_COMISIONES_DEFAULT,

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

        goToPage: (page) => {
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
                bodyRequest: FILTERS_CONTRATOS_COMISIONES_DEFAULT
            }));
        }
    })
);