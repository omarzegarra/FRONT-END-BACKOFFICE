import { create } from "zustand";
import { IGetListSuscripcionesBody } from "../interfaces/subscription.interface";
import { getToday } from "modules/public-funds/const";

export const INITIAL_VALUES_URL = {
  page: 1,
  size: 5,
};

export const DEFAULT_PUBLIC_FUNDS_FILTER = {
  fondo: "",
  participe: "",
  fechaReg: "",
  estado: "",
  fechaInv: null,
  codusu: ""
}

interface State {
  urlParams: {
    page: number;
    size: number;
  };
  bodyRequest: IGetListSuscripcionesBody
}

interface Actions {
  resetState: () => void;
  setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
  setUrlParams: (data: Partial<State["urlParams"]>) => void
}

export const useFilterParamsSubscriptionFund = create<State & Actions>()(
  (set, get) => ({
    urlParams: {
      ...INITIAL_VALUES_URL
    },
    bodyRequest: {
      ...DEFAULT_PUBLIC_FUNDS_FILTER
    },
    resetState: () => {
      set(() => ({
        ...get(),
        urlParams: INITIAL_VALUES_URL,
        bodyRequest: DEFAULT_PUBLIC_FUNDS_FILTER,
      }));
    },
    setUrlParams: (newData: Partial<State["urlParams"]>) => {
      const newInitialValues = { ...get().urlParams, ...newData };
      set(() => ({ ...get(), urlParams: newInitialValues }));
    },
    setBodyRequest: (newData: Partial<State["bodyRequest"]>) => {
      const newInitialValues = { ...get().bodyRequest, ...newData };
      set(() => ({ ...get(), bodyRequest: newInitialValues }));
    },
  })
)