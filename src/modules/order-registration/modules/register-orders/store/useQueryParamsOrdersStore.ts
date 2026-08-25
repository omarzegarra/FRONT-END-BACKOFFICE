import { create } from "zustand";
import { FilterRegisterOrdersSchema } from "../schema/filter-register-orders.schema";
import { DEFAULT_VALUES_FILTER_REGISTER_ORDERS } from "../const";
import { IOrderApprovalFormat } from "modules/order-registration/interface/approval.interface";

export const INITIAL_VALUES_URL = {
  page: 1,
  size: 5,
};

interface State {
  urlParams: {
    page: number;
    size: number;
  };
  bodyRequest: FilterRegisterOrdersSchema;
  sseOrders: IOrderApprovalFormat[];
}

interface Actions {
  setUrlParams: (data: Partial<State["urlParams"]>) => void;
  setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
  resetState: () => void;
  updateOrderFromSSE: (incoming: IOrderApprovalFormat) => void;
  clearSseOrders: () => void;
  // Descarta las filas optimistas cuyo orderNumber ya llegó como fila real desde la API — ver
  // useGetListOrdersTotal.ts. Se llama con la lista de orderNumber ya resueltos, no con los que
  // hay que mantener.
  pruneSseOrders: (resolvedOrderNumbers: string[]) => void;
}

export const useQueryParamsOrdersStore = create<State & Actions>()(
  (set, get) => ({
    urlParams: {
      ...INITIAL_VALUES_URL,
    },
    bodyRequest: {
      ...DEFAULT_VALUES_FILTER_REGISTER_ORDERS,
    },
    sseOrders: [],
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
        urlParams: INITIAL_VALUES_URL,
        bodyRequest: DEFAULT_VALUES_FILTER_REGISTER_ORDERS,
        sseOrders: [],
      }));
    },
    updateOrderFromSSE: (incoming: IOrderApprovalFormat) => {
      const { sseOrders } = get();
      const idx = sseOrders.findIndex((o) => o.orderNumber === incoming.orderNumber);
      if (idx >= 0) {
        const updated = [...sseOrders];
        updated[idx] = incoming;
        set({ sseOrders: updated });
      } else {
        set({ sseOrders: [incoming, ...sseOrders] });
      }
    },
    clearSseOrders: () => {
      set({ sseOrders: [] });
    },
    pruneSseOrders: (resolvedOrderNumbers: string[]) => {
      const { sseOrders } = get();
      if (sseOrders.length === 0 || resolvedOrderNumbers.length === 0) return;
      const remaining = sseOrders.filter((o) => !resolvedOrderNumbers.includes(o.orderNumber));
      if (remaining.length !== sseOrders.length) {
        set({ sseOrders: remaining });
      }
    },
  })
);
