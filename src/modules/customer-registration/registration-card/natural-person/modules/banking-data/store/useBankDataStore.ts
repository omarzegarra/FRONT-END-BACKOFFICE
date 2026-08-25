import { create } from "zustand";
import { BankDataSchema } from "../schema/bank-data-schema";
import { createJSONStorage, persist } from "zustand/middleware";

interface State {
  isCompleted: boolean;
  initialValues: BankDataSchema[];
}

interface Action {
  setIsCompleted: (isCompleted: boolean) => void;
  setInitialValues: (initialValues: BankDataSchema[]) => void;
  reset: () => void;
}

export const useBankDataStore = create<State & Action>()(
  persist(
    (set, get) => ({
      isCompleted: false,
      initialValues: [],
      setIsCompleted: (isCompleted: boolean) => {
        set(() => ({ ...get(), isCompleted }));
      },
      setInitialValues: (newData: BankDataSchema[]) => {
        set(() => ({ ...get(), initialValues: newData }));
      },
      reset: () => {
        set(() => ({
          isCompleted: false,
          initialValues: [],
        }));
      },
    }),
    {
      name: "bank-data-store",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
