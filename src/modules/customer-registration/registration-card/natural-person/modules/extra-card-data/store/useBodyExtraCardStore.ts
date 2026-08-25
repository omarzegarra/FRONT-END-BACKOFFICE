
// stores/useExtraCardBodyStore.ts
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { formatExtraCardAdapter } from "../adapter/format-extra-card.adapter";

// Ajusta el tipo de acuerdo al retorno real de formatExtraCardAdapter
export type ExtraCardBody = ReturnType<typeof formatExtraCardAdapter> | null;

interface ExtraCardBodyState {
  extraCardBody: ExtraCardBody;
}

interface ExtraCardBodyActions {
  setExtraCardBody: (body: NonNullable<ExtraCardBody>) => void;
  resetExtraCardBody: () => void;
}

export const useExtraCardBodyStore = create<ExtraCardBodyState & ExtraCardBodyActions>()(
  persist(
    (set) => ({
      extraCardBody: null,
      setExtraCardBody: (body) => set({ extraCardBody: body }),
      resetExtraCardBody: () => set({ extraCardBody: null }),
    }),
    {
      name: "extra-card-body", // clave en sessionStorage
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
