import { create } from "zustand";
import { FilterAssetDashboardSchema, FILTERS_DASHBOARD_DEFAULT } from "../schemas/dashboard-filter.schema";

const INITIAL_URL_PARAMS = {
    page: 1,
    size: 10,
};

interface State {
    urlParams: {
        page: number;
        size: number;
    };
    bodyRequest: FilterAssetDashboardSchema;
    hasSearched: boolean;
}

interface Actions {
    setUrlParams:   (data: Partial<State["urlParams"]>)   => void;
    setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
    setHasSearched: (value: boolean) => void;
    resetState:     () => void;
}

export const useAssetDashboardParams = create<State & Actions>()(
    (set, get) => ({
        urlParams: {
            ...INITIAL_URL_PARAMS,
        },
        bodyRequest: {
            ...FILTERS_DASHBOARD_DEFAULT,
        },
        hasSearched: false,
        setUrlParams: (newData) => {
            set((state) => ({
                urlParams: { ...state.urlParams, ...newData },
            }));
        },
        setBodyRequest: (newData) => {
            set((state) => ({
                bodyRequest: { ...state.bodyRequest, ...newData },
            }));
        },
        setHasSearched: (value) => {
            set({ hasSearched: value });
        },
        resetState: () => {
            set({
                urlParams: { ...INITIAL_URL_PARAMS },
                bodyRequest: { ...FILTERS_DASHBOARD_DEFAULT },
                hasSearched: false,
            });
        },
    })
);