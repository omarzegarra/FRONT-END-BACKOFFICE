import { create } from "zustand";
import { PersonalDataSchema } from "../schema/personal-data.schema";
import { createJSONStorage, persist } from "zustand/middleware";
import { INITIAL_VALUES_PERSONAL_DATA } from "../constants/initial-values";

interface State {
  isCompleted: boolean;
  initialValues: PersonalDataSchema;
}

interface Action {
  setIsCompleted: (isCompleted: boolean) => void;
  setInitialValues: (initialValues: Partial<PersonalDataSchema>) => void;
  reset: () => void;
}

export const useGeneralDataPersonStore = create<State & Action>()(
  persist(
    (set, get) => ({
      isCompleted: false,
      initialValues: INITIAL_VALUES_PERSONAL_DATA,
      setInitialValues: (newData: Partial<PersonalDataSchema>) => {
        set(() => ({
          ...get(),
          initialValues: { ...get().initialValues, ...newData },
        }));
      },
      setIsCompleted: (isCompleted: boolean) => {
        set(() => ({ ...get(), isCompleted }));
      },
      reset: () => {
        set(() => ({
          ...get(),
          isCompleted: false,
          initialValues: INITIAL_VALUES_PERSONAL_DATA,
        }));
      },
    }),
    {
      name: "general-data-person-store",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
