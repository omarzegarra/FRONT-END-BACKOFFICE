import { create } from "zustand";
import { PlanContableMaestroSchema } from "../schema/plan-contable-maestro.schema";
import { FILTERS_PLAN_CONTABLE_MAESTRO_DEFAULT } from "../const";

const INITIAL_URL_PARAMS = {
    page: 1,
    size: 5,
};

interface State {
    urlParams: {
        page: number;
        size: number;
    };
    bodyRequest: PlanContableMaestroSchema;
}

interface Actions {
    setUrlParams: (data: Partial<State["urlParams"]>) => void;
    setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
    goToPage: (page: number) => void;
    applyFilters: (data: PlanContableMaestroSchema) => void;
    resetState: () => void;
}

export const usePlanContableMaestroParams = create<State & Actions>()(
    (set) => ({
        urlParams: INITIAL_URL_PARAMS,
        bodyRequest: FILTERS_PLAN_CONTABLE_MAESTRO_DEFAULT,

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
                bodyRequest: FILTERS_PLAN_CONTABLE_MAESTRO_DEFAULT,
            }));
        },
    })
);