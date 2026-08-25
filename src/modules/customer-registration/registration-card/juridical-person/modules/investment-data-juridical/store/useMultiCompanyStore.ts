import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface State {
  hasMultiCompany: string;
}

interface Actions {
  setValues: (data: Partial<State>) => void;
  reset: () => void;
}

const initialValues: State = {
  hasMultiCompany: "0",
};

export const useMultiCompanyStore = create<State & Actions>()(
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
      name: "multi-company-type-storage",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
