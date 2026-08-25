import { create } from 'zustand';
import { IBusquedaOrdenesRequest } from '../interfaces/request/ordenes.interface';

const INITIAL_BODY: IBusquedaOrdenesRequest = {
  codEmpresa: 1,
  codUsuario: 0,
};

const INITIAL_URL_PARAMS = { page: 1, size: 20 };

interface State {
  bodyRequest: IBusquedaOrdenesRequest;
  urlParams: { page: number; size: number };
  hasSearched: boolean;
}

interface Actions {
  setBodyRequest: (data: Partial<IBusquedaOrdenesRequest>) => void;
  setUrlParams: (data: Partial<{ page: number; size: number }>) => void;
  setHasSearched: (value: boolean) => void;
  resetState: () => void;
}

export const useOrdenesStore = create<State & Actions>()((set, get) => ({
  bodyRequest: INITIAL_BODY,
  urlParams: INITIAL_URL_PARAMS,
  hasSearched: false,

  setBodyRequest: (data) =>
    set(() => ({ ...get(), bodyRequest: { ...get().bodyRequest, ...data } })),

  setUrlParams: (data) =>
    set(() => ({ ...get(), urlParams: { ...get().urlParams, ...data } })),

  setHasSearched: (value) => set(() => ({ hasSearched: value })),

  resetState: () =>
    set(() => ({
      bodyRequest: INITIAL_BODY,
      urlParams: INITIAL_URL_PARAMS,
      hasSearched: false,
    })),
}));
