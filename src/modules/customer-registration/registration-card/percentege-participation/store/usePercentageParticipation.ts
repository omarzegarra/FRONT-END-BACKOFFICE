import { create } from "zustand";
import {
  CustomerParticipant,
  PooledCustomers,
} from "../schema/pooled-customers.schema";
import { createJSONStorage, persist } from "zustand/middleware";
import { INITIAL_CUSTOMER_PARTICIPANT } from "../constants";

interface State {
  initialValues: PooledCustomers;
  isCompleted: boolean;
  currentParticipant: CustomerParticipant;
}

interface Action {
  setInitialValues: (values: Partial<PooledCustomers>) => void;
  setIsCompleted: (isCompleted: boolean) => void;
  setCurrentParticipant: (participant: Partial<CustomerParticipant>) => void;
  updateCustomersPooled: (values: CustomerParticipant) => void;
  reset: () => void;
}

export const usePercentageParticipationStore = create<State & Action>()(
  persist(
    (set, get) => ({
      initialValues: INITIAL_CUSTOMER_PARTICIPANT,
      isCompleted: false,
      currentParticipant: {},
      setInitialValues: (values: Partial<PooledCustomers>) => {
        set(() => ({
          ...get(),
          initialValues: { ...get().initialValues, ...values },
        }));
      },
      updateCustomersPooled: (values: CustomerParticipant) => {
        set((state) => {
          const updateCustomers = state.initialValues.customerParticipants.map(
            (customer) => {
              if (customer.index === values.index) {
                return { ...customer, ...values };
              }
              return customer;
            }
          );

          return {
            ...state,
            initialValues: {
              ...state.initialValues,
              customerParticipants: updateCustomers,
            },
          };
        });
      },
      setIsCompleted: (isCompleted: boolean) => {
        set(() => ({ ...get(), isCompleted }));
      },
      setCurrentParticipant: (participant: Partial<CustomerParticipant>) => {
        set(() => ({
          ...get(),
          currentParticipant: { ...get().currentParticipant, ...participant },
        }));
      },
      reset: () => {
        set(() => ({
          ...get(),
          initialValues: INITIAL_CUSTOMER_PARTICIPANT,
          isCompleted: false,
          currentParticipant: {},
        }));
      },
    }),
    {
      name: "percentage-participation-store",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
