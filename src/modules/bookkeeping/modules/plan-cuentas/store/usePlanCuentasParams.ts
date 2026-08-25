import { create } from "zustand";
import { FILTERS_PLAN_CUENTAS_DEFAULT } from "../const";
import { PlanCuentasSchema } from "../schema/plan-cuentas.schema";

const INITIAL_URL_PARAMS = {
    page: 1,
    size: 20
};

interface State {
    urlParams: {
        page: number;
        size: number;
    };
    bodyRequest: PlanCuentasSchema;
}

interface Actions {
    setUrlParams: (data: Partial<State["urlParams"]>) => void;
    setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
    goToPage: (page: number) => void;
    gotToPage: (page: number) => void;
    applyFilters: (data: PlanCuentasSchema) => void;
    resetState: () => void;
}

export const usePlanCuentasParams = create<State & Actions>()(
    (set) => ({
        urlParams: INITIAL_URL_PARAMS,
        bodyRequest: FILTERS_PLAN_CUENTAS_DEFAULT,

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
                bodyRequest: FILTERS_PLAN_CUENTAS_DEFAULT
            }));
        }
    })
);