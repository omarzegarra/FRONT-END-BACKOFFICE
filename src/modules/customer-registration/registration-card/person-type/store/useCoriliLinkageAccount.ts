import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { TypeCorilLinkageAccountSchema } from "../schema/typeCorilLinkageAccount.schema";

interface State {
  initialValues: TypeCorilLinkageAccountSchema;
  isCompleted: boolean;
}

interface Actions {
  setInitialValues: (values: State["initialValues"]) => void;
  setIsCompleted: (value: boolean) => void;
  reset: () => void;
}

export const useCoriliLinkageAccountStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      initialValues: {
        vinculationCoril: "",
        hasVinculationCoril: false,
        policyTerms: false,
        policyProtection: false,
        addons: false,
        officer: "",
      },
      isCompleted: false,
      setInitialValues: (values: State["initialValues"]) => {
        set((state) => ({
          ...state,
          initialValues: { ...state.initialValues, ...values },
        }));
      },
      setIsCompleted: (isCompleted: boolean) => {
        set(() => ({ ...get(), isCompleted }));
      },
      reset: () => {
        set(() => ({
          ...get(),
          initialValues: {
            vinculationCoril: "",
            hasVinculationCoril: false,
            policyTerms: false,
            policyProtection: false,
            addons: false,
            officer: "",
          },
          isCompleted: false,
        }));
      },
    }),
    {
      name: "coril-linkage-account-storage",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
