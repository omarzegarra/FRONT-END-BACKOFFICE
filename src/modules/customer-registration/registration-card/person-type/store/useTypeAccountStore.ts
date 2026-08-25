import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface State {
  isCompleted: boolean;
  initialValues: {
    typeAccount: string;
    typeOption: string;
  };
}

interface Action {
  setIsCompleted: (isCompleted: boolean) => void;
  setInitialValues: (data: Partial<State["initialValues"]>) => void;
  reset: () => void;
}

export const useTypeAccountStore = create<State & Action>()(
  persist(
    (set, get) => ({
      isCompleted: false,
      initialValues: {
        typeAccount: "",
        typeOption: "",
      },
      setIsCompleted: (isCompleted: boolean) => {
        set(() => ({ ...get(), isCompleted }));
      },
      setInitialValues: (newData: Partial<State["initialValues"]>) => {
        set(() => ({
          ...get(),
          initialValues: { ...get().initialValues, ...newData },
        }));
      },
      reset: () => {
        set(() => ({
          ...get(),
          isCompleted: false,
          initialValues: {
            typeAccount: "",
            typeOption: "",
          },
        }));
      },
    }),
    {
      name: "type-account-store",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
