import { create } from "zustand";
import { ISolicitudListRequest } from "../interfaces/request/solicitud.interface";

const INITIAL_PAGINATION = { page: 1, size: 5 };

const INITIAL_BODY: ISolicitudListRequest = {
  empresaId: null,
  clienteId: null,
  tipoServicioId: null,
  fechaDesde: "",
  fechaHasta: "",
  estado: null,
  flagEstado: "OFF",
  paginacion: { pagina: 1, registrosPorPagina: 5, totalRegistros: 1 },
};

interface State {
  pagination: { page: number; size: number };
  bodyRequest: ISolicitudListRequest;
}

interface Actions {
  setPagination: (data: Partial<State["pagination"]>) => void;
  setBodyRequest: (data: Partial<ISolicitudListRequest>) => void;
  resetState: () => void;
}

export const useSolicitudesParams = create<State & Actions>()((set, get) => ({
  pagination: { ...INITIAL_PAGINATION },
  bodyRequest: { ...INITIAL_BODY },
  setPagination: (newData) => {
    set((state) => ({ pagination: { ...state.pagination, ...newData } }));
  },
  setBodyRequest: (newData) => {
    set((state) => ({
      bodyRequest: { ...state.bodyRequest, ...newData },
    }));
  },
  resetState: () => {
    set(() => ({
      pagination: { ...INITIAL_PAGINATION },
      bodyRequest: { ...INITIAL_BODY },
    }));
  },
}));
