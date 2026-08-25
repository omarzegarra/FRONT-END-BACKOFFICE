import { create } from "zustand";

interface State {
  bodyRequest: {
    numeroFactura: string;
    numeroOperacion: string;
    nombreCliente: string;
    libreria: string;
    estadoPago: string;
  };
  page: number;
  size: number;
}

const INITIAL_VALUES_BODY = {
  numeroFactura: "",
  numeroOperacion: "",
  nombreCliente: "",
  libreria: "",
  estadoPago: "TODAS",
};

interface Actions {
  setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
  setPagination: (page: number, size: number) => void;
  resetState: () => void;
}

export const useQueryParamsDesaplicacionStore = create<State & Actions>()(
  (set, get) => ({
    bodyRequest: {
      ...INITIAL_VALUES_BODY,
    },
    page: 1,
    size: 20,

    setBodyRequest: (newData: Partial<State["bodyRequest"]>) => {
      const newValues = { ...get().bodyRequest, ...newData };
      set(() => ({ ...get(), bodyRequest: newValues }));
    },

    setPagination: (page: number, size: number) => {
      set(() => ({ ...get(), page, size }));
    },

    resetState: () => {
      set(() => ({
        ...get(),
        bodyRequest: INITIAL_VALUES_BODY,
        page: 1,
        size: 20,
      }));
    },
  })
);