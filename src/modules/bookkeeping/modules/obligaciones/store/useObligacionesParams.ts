import { create } from "zustand";
import { ObligacionesSchema } from "../schema/obligaciones.schema";
import { FILTERS_OBLIGACIONES_DEFAULT } from "../const";

interface ObligacionesParamsState {
    urlParams: Record<string, any>;
    bodyRequest: ObligacionesSchema;
}

interface ObligacionesParamsActions {
    setUrlParams: (params: Record<string, any>) => void;
    setBodyRequest: (body: ObligacionesSchema) => void;
    reset: () => void;
}

const initialState: ObligacionesParamsState = {
    urlParams: {
        page: 0,
        size: 10,
    },
    bodyRequest: FILTERS_OBLIGACIONES_DEFAULT,
};

export const useObligacionesParamsStore = create<ObligacionesParamsState & ObligacionesParamsActions>((set) => ({
    ...initialState,
    setUrlParams: (params: Record<string, any>) =>
        set((state) => ({
            urlParams: { ...state.urlParams, ...params },
        })),
    setBodyRequest: (body: ObligacionesSchema) =>
        set(() => ({
            bodyRequest: body,
        })),
    reset: () => set(() => ({ ...initialState })),
}));