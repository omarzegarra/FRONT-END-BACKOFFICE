import { create } from "zustand";
import { INITIAL_VALUES_BODY_REQUEST, INITIAL_VALUES_URL_PARAMS } from "modules/values/consts";
import { IBodyListaTransRequest } from "../interfaces/request/lista-transferencia.interface";
import { INITIAL_VALUES_BODY_TRANS_REQUEST, INITIAL_VALUES_URL_TRANS_PARAMS } from "../consts";

interface State {
  urlParams: {
    page: number;
    size: number;
  };
  bodyRequest: IBodyListaTransRequest;
}

interface Actions {
  setUrlParams: (data: Partial<State["urlParams"]>) => void;
  setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
  resetState: () => void;
}

export const useQueryParamsTransferStore = create<State & Actions>()(
  (set, get) => ({
    urlParams: {
      ...INITIAL_VALUES_URL_TRANS_PARAMS,
    },
    bodyRequest: {
      ...INITIAL_VALUES_BODY_TRANS_REQUEST,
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
        urlParams: INITIAL_VALUES_URL_PARAMS,
        bodyRequest: INITIAL_VALUES_BODY_REQUEST,
      }));
    },
  })
);
