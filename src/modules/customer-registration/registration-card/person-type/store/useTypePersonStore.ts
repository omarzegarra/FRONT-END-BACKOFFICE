import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface State {
  isCompleted: boolean;
  initialValues: {
    typePerson: string;
  };
}

interface Action {
  setInitialState: (data: Partial<State["initialValues"]>) => void;
  setIsCompleted: (isCompleted: boolean) => void;
  reset: () => void;
}

export const useTypePersonStore = create<State & Action>()(
  persist(
    (set, get) => ({
      isCompleted: false,
      initialValues: {
        typePerson: "",
      },
      setInitialState: (newData: Partial<State["initialValues"]>) => {
        set(() => ({ ...get(), initialValues: { ...get().initialValues, ...newData } }));
      },
      setIsCompleted: (isCompleted:boolean) => {
        set(() => ({ ...get(), isCompleted }));
      },
      reset: () => {
        set(() => ({ ...get(), isCompleted: false, initialValues: { typePerson: "" } }));
      },
    }),
    {
      name: "type-person-store",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
