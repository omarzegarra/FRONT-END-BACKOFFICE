import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface State {
  actionCard: "register" | "update";
}

interface Actions {
  setActionCard: (actionCard: "register" | "update") => void;
  reset: () => void;
}

export const useActionCardStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      actionCard: "register",
      setActionCard: (actionCard: "register" | "update") => {
        set({ actionCard });
      },
      reset: () => {
        set({ actionCard: "register" });
      },
    }),
    {
      name: "action-card-storage",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
