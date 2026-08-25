import { create } from "zustand";
import { IUrlParamsRejected } from "../interfaces/related-management.interface";

export const INITIAL_VALUES_URL_PARAMS_REJECTED: IUrlParamsRejected = {
  empresaId: null,
  nombre: null,
  nroDocumento: null,
  size: 10,
  page: 1,
};

interface State {
  urlParams: IUrlParamsRejected;
}

interface Actions {
  setUrlParams: (data: Partial<IUrlParamsRejected>) => void;
  setPageParams: (data: { page: number; size: number }) => void;
  resetState: () => void;
}

export const useRejectedStore = create<State & Actions>((set, get) => ({
  urlParams: { ...INITIAL_VALUES_URL_PARAMS_REJECTED },

  setUrlParams: (newData: Partial<IUrlParamsRejected>) => {
    const newUrlParams = { ...get().urlParams, ...newData };
    set(() => ({ urlParams: newUrlParams }));
  },

  setPageParams: (newData: { page: number; size: number }) => {
    const newUrlParams = { ...get().urlParams, ...newData };
    set(() => ({ urlParams: newUrlParams }));
  },

  resetState: () => {
    set(() => ({ urlParams: INITIAL_VALUES_URL_PARAMS_REJECTED }));
  },
}));
