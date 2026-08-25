import { create } from "zustand";
import { ReportesContablesSchema } from "../schema/reportes-contables.schema";
import { FILTERS_REPORTES_CONTABLES_DEFAULT } from "../const";
import { ReportesContablesContext } from "../interface/reportes-contables.interface";
import { AccountingContext } from "../../accounting-entries/ui/modal-preview-report-accounting/types/accounting";

const INITIAL_URL_PARAMS = {
    page: 1,
    size: 5
};

interface State {
    urlParams: { page: number; size: number; };
    bodyRequest: ReportesContablesSchema;
    context: AccountingContext | null;
}

interface Actions {
    setUrlParams: (data: Partial<State["urlParams"]>) => void;
    setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
    goToPage: (page: number) => void;
    applyFilters: (data: ReportesContablesSchema, context: AccountingContext | null) => void;
    resetState: () => void;
}

export const useReportesContablesParams = create<State & Actions>()(
    (set) => ({
        urlParams: INITIAL_URL_PARAMS,
        bodyRequest: FILTERS_REPORTES_CONTABLES_DEFAULT,
        context: null,

        setUrlParams: (newData) => set((state) => ({
            urlParams: { ...state.urlParams, ...newData }
        })),

        setBodyRequest: (newData) => set((state) => ({
            bodyRequest: { ...state.bodyRequest, newData }
        })),

        goToPage: (page) => set((state) => ({
            urlParams: { ...state.urlParams, page }
        })),

        applyFilters: (data, context) => set(() => ({
            bodyRequest: data,
            context,
            urlParams: { ...INITIAL_URL_PARAMS, page: 1 },
        })),

        resetState: () => set(() => ({
            urlParams: INITIAL_URL_PARAMS,
            bodyRequest: FILTERS_REPORTES_CONTABLES_DEFAULT,
            context: null
        })),
    })
);