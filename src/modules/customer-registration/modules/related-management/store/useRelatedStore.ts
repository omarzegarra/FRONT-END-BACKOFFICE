import { create } from "zustand";
import { IUrlParamsRelated } from "../interfaces/related-management.interface";

export const INITIAL_VALUES_URL_PARAMS_RELATED: IUrlParamsRelated = {
  empresaId: null,
  nombre: null,
  nroDocumento: null,
  tipoVinculacionId: null,
  relacionId: null,
  cargoId: null,
  estado: null,
  size: 10,
  page: 1,
};

interface State {
  urlParams: IUrlParamsRelated;
}

interface Actions {
  setUrlParams: (data: Partial<IUrlParamsRelated>) => void;
  setPageParams: (data: { page: number; size: number }) => void;
  resetState: () => void;
}

export const useRelatedStore = create<State & Actions>((set, get) => ({
  urlParams: { ...INITIAL_VALUES_URL_PARAMS_RELATED },

  setUrlParams: (newData: Partial<IUrlParamsRelated>) => {
    const newUrlParams = { ...get().urlParams, ...newData };
    set(() => ({ urlParams: newUrlParams }));
  },

  setPageParams: (newData: { page: number; size: number }) => {
    const newUrlParams = { ...get().urlParams, ...newData };
    set(() => ({ urlParams: newUrlParams }));
  },

  resetState: () => {
    set(() => ({ urlParams: INITIAL_VALUES_URL_PARAMS_RELATED }));
  },
}));