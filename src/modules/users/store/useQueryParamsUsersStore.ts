import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface State {
  urlParams: {
    page: number;
    size: number;
  };
  bodyRequest: {
    dni: string | null;
    apellidos: string | null;
    nombre: string | null;
    correo: string | null;
  };
}

interface Actions {
  setUrlParams: (data: Partial<State["urlParams"]>) => void;
  setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
  resetState: () => void;
}

const initialValuesUrlParams = {
  page: 1,
  size: 5,
};

const initialValuesBodyRequest = {
  dni: null,
  apellidos: null,
  nombre: null,
  correo: null,
};

export const useQueryParamasUsersStore = create<State & Actions>()(
  (set, get) => ({
    urlParams: {
      ...initialValuesUrlParams,
    },
    bodyRequest: {
      ...initialValuesBodyRequest,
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
        urlParams: initialValuesUrlParams,
        bodyRequest: initialValuesBodyRequest,
      }))
    }
  })
);
