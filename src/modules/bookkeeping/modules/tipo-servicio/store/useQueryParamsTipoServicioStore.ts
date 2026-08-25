import { create } from "zustand";

interface State {
    bodyRequest: {
        tipoServicioVode: string;
    };
}

const INITIAL_VALUES_BODY = {
    tipoServicioVode: ""
};

interface Actions {
    setBodyRequest: (newData: Partial<State["bodyRequest"]>) => void;
    resetState: () => void;
}

export const useQueryParamsTipoServicioStore = create<State & Actions>()(
    (set, get) => ({
    bodyRequest: {
      ...INITIAL_VALUES_BODY,
    },
    setBodyRequest: (newData: Partial<State["bodyRequest"]>) => {
      const newInitialValues = { ...get().bodyRequest, ...newData };
      set(() => ({ ...get(), bodyRequest: newInitialValues }));
    },
    resetState: () => {
      set(() => ({
        ...get(),
        bodyRequest: INITIAL_VALUES_BODY,
      }));
    },
  })
);