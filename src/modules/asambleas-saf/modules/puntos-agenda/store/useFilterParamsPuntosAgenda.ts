import { create } from "zustand";
import { IGetListPuntosAgendaBody } from "../interface/puntos-agenda";

export const DEFAULT_VALUES_AGENDA_ITEMS_FILTER = {
  anio: "",
  codFondo: "0"
}

interface State {
  bodyRequest: IGetListPuntosAgendaBody
}

interface Actions {
  setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
}

export const useFilterParamsPuntosAgenda = create<State & Actions>()(
  (set, get) => ({
    bodyRequest: {
      ...DEFAULT_VALUES_AGENDA_ITEMS_FILTER
    },
    setBodyRequest: (newData: Partial<State["bodyRequest"]>) => {
      const newInitialValues = { ...get().bodyRequest, ...newData };
      set(() => ({ ...get(), bodyRequest: newInitialValues }));
    },
  })
)