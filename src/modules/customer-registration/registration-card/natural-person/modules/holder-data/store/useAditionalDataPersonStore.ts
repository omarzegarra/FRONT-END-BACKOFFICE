import { create } from "zustand";
import { FormAdditionalDataSchema } from "../schema/form-aditonal-data.schema";
import { createJSONStorage, persist } from "zustand/middleware";
import { INITIAL_VALUES_ADITIONAL_DATA } from "../constants/initial-values";

interface State {
  isCompleted: boolean;
  initialValues: FormAdditionalDataSchema;
}

interface Action {
  setIsCompleted: (isCompleted: boolean) => void;
  setInitialValues: (initialValues: Partial<FormAdditionalDataSchema>) => void;
  reset: () => void;
}

export const useAditionalDataPersonStore = create<State & Action>()(
  persist(
    (set, get) => ({
      isCompleted: false,
      initialValues: INITIAL_VALUES_ADITIONAL_DATA,
      setIsCompleted: (isCompleted: boolean) => {
        set(() => ({ ...get(), isCompleted }));
      },
      setInitialValues: (newData: Partial<FormAdditionalDataSchema>) => {
        set(() => ({
          ...get(),
          initialValues: { ...get().initialValues, ...newData },
        }));
      },
      reset: () => {
        set(() => ({
          ...get(),
          isCompleted: false,
          initialValues: INITIAL_VALUES_ADITIONAL_DATA,
        }));
      },
    }),
    {
      name: "aditional-data-person-store",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
