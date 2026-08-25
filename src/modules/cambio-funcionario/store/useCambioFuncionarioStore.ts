import { create } from "zustand";

interface BodyRequest {
  codemp: number | null;
  codigoCliente: number | null;
  nroDocumento: string | null;
  nombres: string | null;
}

const INITIAL_BODY: BodyRequest = {
  codemp: null,
  codigoCliente: null,
  nroDocumento: null,
  nombres: null,
};

const INITIAL_URL_PARAMS = {
  page: 1,
  size: 10,
};

interface State {
  bodyRequest: BodyRequest;
  urlParams: typeof INITIAL_URL_PARAMS;
}

interface Actions {
  setBodyRequest: (data: Partial<BodyRequest>) => void;
  setUrlParams: (data: Partial<typeof INITIAL_URL_PARAMS>) => void;
  reset: () => void;
}

export const useCambioFuncionarioStore = create<State & Actions>()((set, get) => ({
  bodyRequest: { ...INITIAL_BODY },
  urlParams: { ...INITIAL_URL_PARAMS },
  setBodyRequest: (newData) =>
    set(() => ({ bodyRequest: { ...get().bodyRequest, ...newData } })),
  setUrlParams: (newData) =>
    set(() => ({ urlParams: { ...get().urlParams, ...newData } })),
  reset: () =>
    set(() => ({
      bodyRequest: { ...INITIAL_BODY },
      urlParams: { ...INITIAL_URL_PARAMS },
    })),
}));
