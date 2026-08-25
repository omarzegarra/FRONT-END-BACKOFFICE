import { persist, createJSONStorage } from "zustand/middleware";
import { create } from "zustand";
import { ShareholderDataJuridicalSchema } from "../schema/shareholder-data-juridical.schema";
import { ShareholderDataNaturalSchema } from "../schema/shareholder-data-natural.schema";

export interface BaseAccordeonItem<T> {
  id: string;
  status: string;
  type: string;
  data: T;
}

interface State {
  isCompleted: boolean;
  initialValuesJuridical: BaseAccordeonItem<ShareholderDataJuridicalSchema>[];
  initialValuesNatural: BaseAccordeonItem<ShareholderDataNaturalSchema>[];
}

interface Action {
  setIsCompleted: (isCompleted: boolean) => void;
  setInitialValuesJuridical: (
    values: BaseAccordeonItem<ShareholderDataJuridicalSchema>[],
  ) => void;
  setInitialValuesNatural: (
    values: BaseAccordeonItem<ShareholderDataNaturalSchema>[],
  ) => void;
  reset: () => void;
}

export const useShareholderData = create<State & Action>()(
  persist(
    (set, get) => ({
      isCompleted: false,
      initialValuesJuridical: [],
      initialValuesNatural: [],

      setIsCompleted: (isCompleted) => {
        set({ isCompleted });
      },

      setInitialValuesJuridical: (values) => {
        set({ initialValuesJuridical: values });
      },

      setInitialValuesNatural: (values) => {
        set({ initialValuesNatural: values });
      },
      reset: () => {
        set({
          isCompleted: false,
          initialValuesJuridical: [],
          initialValuesNatural: [],
        });
      },
    }),
    {
      name: "shareholder-juridica-store",
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
);
