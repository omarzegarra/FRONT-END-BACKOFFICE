import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface State {
  selectedSignature: string;
}

interface Actions {
  setValues: (data: Partial<State>) => void;
  reset: () => void;
}

const initialValues: State = {
  selectedSignature: "",
};

export const useSignatureStore = create<State & Actions>()(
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
      name: "signature-storage",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
