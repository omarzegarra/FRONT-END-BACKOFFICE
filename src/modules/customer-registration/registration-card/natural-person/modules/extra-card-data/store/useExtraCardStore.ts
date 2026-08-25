import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface State {
  initialValues: {
    companies: string[];
  };
}

interface Actions {
  setInitialValues: (values: State["initialValues"]) => void;
  reset: () => void;
}

export const useExtraCardStore = create<State & Actions>()(
  persist(
    (set) => ({
      initialValues: {
        companies: [],
      },
      setInitialValues: (values: State["initialValues"]) => {
        set({ initialValues: values });
      },
      reset: () => {
        set({ initialValues: { companies: [] } });
      },
    }),
    {
      name: "extra-card-data",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
