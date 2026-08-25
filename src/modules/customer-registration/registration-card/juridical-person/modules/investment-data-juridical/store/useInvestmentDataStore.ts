import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { InvestmentDataSchema } from "../schema/investment-data.schema";

interface State {
  isCompleted: boolean;
  initialValues: InvestmentDataSchema;
}

interface Actions {
  setValues: (data: InvestmentDataSchema) => void;
  setCompleted: (isCompleted: boolean) => void;
  reset: () => void;
}

const initialValues: State = {
  isCompleted: false,
  initialValues: {},
};

export const useInvestmentDataStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      ...initialValues,
      setValues: (newData: InvestmentDataSchema) => {
        set((state) => ({
          ...state,
          initialValues: newData,
        }));
      },
      setCompleted: (isCompleted: boolean) => {
        set(() => ({ ...get(), isCompleted }));
      },
      reset: () => {
        set(() => ({
          ...get(),
          ...initialValues,
        }));
      },
    }),
    {
      name: "investor-juridical-data-store",
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
);
