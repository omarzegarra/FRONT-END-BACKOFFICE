import { create } from "zustand";

interface State {
    urlParams: {
        page: number;
        size: number;
    };
    bodyRequest: {
        companyCode: string;
    };
}

const INITIAL_VALUES_PARAMS = {
    page: 1,
    size: 5
};

const INITIAL_VALUES_BODY = {
    companyCode: ""
};

interface Actions {
    setUrlParams: (data: Partial<State["urlParams"]>) => void;
    setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
    resetState: () => void;
}

export const useQueryParamsMantenimientoStore = create<State & Actions>()(
    (set, get) => ({
    urlParams: {
      ...INITIAL_VALUES_PARAMS,
    },
    bodyRequest: {
      ...INITIAL_VALUES_BODY,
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
        urlParams: INITIAL_VALUES_PARAMS,
        bodyRequest: INITIAL_VALUES_BODY,
      }));
    },
  })
);