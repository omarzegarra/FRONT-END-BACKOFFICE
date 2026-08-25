import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface State {
  clientCode: string;
  // clientCorp: string;
}

interface Actions {
  setInitialValues: (clientCode: string) => void;
  // setInitialCorpValue: (clientCorp: string) => void;
  reset: () => void;
}

export const useClientRegisterStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      clientCode: "",
      // clientCorp: "",
      setInitialValues: (clientCode: string) => {
        set({ clientCode });
      },
      // setInitialCorpValue: (clientCorp: string) => {
      //   set({ clientCorp });
      // },
      reset: () => {
        set({ clientCode: "" });
      },
    }),
    {
      name: "client-register-code",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
