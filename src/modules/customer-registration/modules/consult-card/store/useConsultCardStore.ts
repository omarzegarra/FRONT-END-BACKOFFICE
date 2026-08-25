import { create } from "zustand";
import { BodyRequestClientsSchema } from "../../consult-card/schema/body-request-consult-card.schema";

const INITIAL_VALUES_URL_PARAMS = {
  page: 1,
  size: 5,
};

const INITIAL_VALUES_BODY_REQUEST = {
  codigoCliente: null,
  codEmpresa: null,
  codigoClienteCorp: 0,
  usuario: "",
  codUsuario: null,
  nombreCliente: null,
  numeroDocumento: null,
  estado: null,
  nombreFuncionario: "",
  codigoCavali: "",
  fechaRegistro: null,
};

interface State {
  urlParams: {
    page: number;
    size: number;
  };
  bodyRequest: BodyRequestClientsSchema;
}

interface Actions {
  setUrlParams: (data: Partial<State["urlParams"]>) => void;
  setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
  reset: () => void;
}

export const useConsultCardStore = create<State & Actions>()(
  (set, get) => ({
    urlParams: {
      ...INITIAL_VALUES_URL_PARAMS,
    },
    bodyRequest: {
      ...INITIAL_VALUES_BODY_REQUEST,
    },
    setUrlParams: (newData: Partial<State["urlParams"]>) => {
      set(() => ({ ...get(), urlParams: { ...get().urlParams, ...newData } }));
    },
    setBodyRequest: (newData: Partial<State["bodyRequest"]>) => {
      set(() => ({
        ...get(),
        bodyRequest: { ...get().bodyRequest, ...newData },
      }));
    },
    reset: () => {
      set(() => ({
        ...get(),
        urlParams: INITIAL_VALUES_URL_PARAMS,
        bodyRequest: INITIAL_VALUES_BODY_REQUEST,
      }));
    },
  })
);
