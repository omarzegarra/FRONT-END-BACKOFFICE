import { create } from "zustand";
import { IUrlParamsApproval } from "../interfaces/approval-management.interface";

const INITIAL_VALUES: IUrlParamsApproval = {
  empresaId: null,
  size: 10,
  page: 1,
};

interface State {
  individualParams: IUrlParamsApproval;
  loteParams: IUrlParamsApproval;
  eliminacionParams: IUrlParamsApproval;
}

interface Actions {
  setIndividualPage: (data: { page: number; size: number }) => void;
  setLotePage: (data: { page: number; size: number }) => void;
  setEliminacionPage: (data: { page: number; size: number }) => void;
  setEmpresaId: (empresaId: number) => void;
}

export const useApprovalStore = create<State & Actions>((set, get) => ({
  individualParams: { ...INITIAL_VALUES },
  loteParams: { ...INITIAL_VALUES },
  eliminacionParams: { ...INITIAL_VALUES },

  setIndividualPage: (data) => {
    set({ individualParams: { ...get().individualParams, ...data } });
  },

  setLotePage: (data) => {
    set({ loteParams: { ...get().loteParams, ...data } });
  },

  setEliminacionPage: (data) => {
    set({ eliminacionParams: { ...get().eliminacionParams, ...data } });
  },

  setEmpresaId: (empresaId) => {
    set({
      individualParams: { ...get().individualParams, empresaId, page: 1 },
      loteParams: { ...get().loteParams, empresaId, page: 1 },
      eliminacionParams: { ...get().eliminacionParams, empresaId, page: 1 },
    });
  },
}));
