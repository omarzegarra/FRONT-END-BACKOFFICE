import { create } from "zustand";
import { EmploymentDataSchema } from "../schema/employment-data.schema";
import { createJSONStorage, persist } from "zustand/middleware";
import { INITITAL_VALUES_EMPLOYMENT } from "../../../const";

interface State {
  isCompleted: boolean;
  initialValues: EmploymentDataSchema;
}

interface Action {
  setIsCompleted: (isCompleted: boolean) => void;
  setInitialValues: (newData: Partial<EmploymentDataSchema>) => void;
  reset: () => void;
}

export const useEmploymentDataStore = create<State & Action>()(
  persist(
    (set, get) => ({
      isCompleted: false,
      initialValues: INITITAL_VALUES_EMPLOYMENT,
      setIsCompleted: (isCompleted: boolean) => {
        set(() => ({ ...get(), isCompleted }));
      },
      setInitialValues: (newData: Partial<EmploymentDataSchema>) => {
        set(() => ({ ...get(), initialValues: { ...get().initialValues, ...newData } }));
      },
      reset: () => {
        set(() => ({
          ...get(),
          initialValues: INITITAL_VALUES_EMPLOYMENT,
          isCompleted: false,
        }));
      },
    }),
    {
      name: "employment-data-store",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
