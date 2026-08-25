import { create } from "zustand";
import { IReportClientsRequest } from "../interface/report-clients.interface";

const INITIAL_URL_PARAMS = {
  page: 1,
  size: 5,
};

const INITIAL_BODY_REQUEST: IReportClientsRequest = {
  codigoCliente: null,
  codigoEmpresa: null,
  cliente: null,
  numeroDocumento: null,
  estado: null,
  funcionario: "",
  fechaDesde: null,
  fechaHasta: null,
};



interface State {
  urlParams: {
    page: number;
    size: number;
  };
  bodyRequest: IReportClientsRequest;
  empresaNombre: string;
  canExport: boolean;
}

interface Actions {
  setUrlParams: (data: Partial<State["urlParams"]>) => void;
  setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
  setEmpresaNombre: (nombre: string) => void;
  setCanExport: (value: boolean) => void;
  reset: () => void;
}

export const useReportClientsStore = create<State & Actions>()((set, get) => ({
  urlParams: { ...INITIAL_URL_PARAMS },
  bodyRequest: { ...INITIAL_BODY_REQUEST },
  empresaNombre: "",
  canExport: false,
  setUrlParams: (newData: Partial<State["urlParams"]>) => {
    set(() => ({ ...get(), urlParams: { ...get().urlParams, ...newData } }));
  },
  setBodyRequest: (newData: Partial<State["bodyRequest"]>) => {
    set(() => ({
      ...get(),
      bodyRequest: { ...get().bodyRequest, ...newData },
    }));
  },
  setEmpresaNombre: (nombre: string) => {
    set(() => ({ ...get(), empresaNombre: nombre }));
  },
  setCanExport: (value: boolean) => {
    set(() => ({ ...get(), canExport: value }));
  },
  reset: () => {
    set(() => ({
      ...get(),
      urlParams: INITIAL_URL_PARAMS,
      bodyRequest: INITIAL_BODY_REQUEST,
      empresaNombre: "",
      canExport: false,
    }));
  },
}));
