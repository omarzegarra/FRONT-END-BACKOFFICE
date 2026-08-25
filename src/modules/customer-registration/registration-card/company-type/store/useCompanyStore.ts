import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface State {
  company: string;
  isCompleted: boolean;
}

interface Actions {
  setValues: (data: Partial<State>) => void;
  reset: () => void;
}

const initialValues: State = {
  company: "",
  isCompleted: false,
};

export const useCompanyStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      ...initialValues,
      setValues: (newData: Partial<State>) => {
        set(() => ({ ...get(), ...newData }));
      },
      reset: () => {
        set(() => ({
          ...get(),
          ...initialValues,
        }));
      },
    }),
    {
      name: "company-type-storage",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
