import { create } from "zustand";
import { NaturalInvestorProfileSchema } from "../schema/natural-investor-profile.schema";
import { createJSONStorage, persist } from "zustand/middleware";
import { INITIAL_NATURAL_INVESTOR_PROFILE } from "../../holder-data/constants/initial-values";

interface State {
  initialValues: NaturalInvestorProfileSchema;
  isCompleted: boolean;
}

interface Actions {
  setInitialValues: (values: NaturalInvestorProfileSchema) => void;
  setIsCompleted: (isCompleted: boolean) => void;
  reset: () => void;
}

export const useNaturalInvestorProfileStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      isCompleted: false,
      initialValues: INITIAL_NATURAL_INVESTOR_PROFILE,
      setInitialValues: (data: NaturalInvestorProfileSchema) => {
        set(() => ({
          ...get(),
          initialValues: { ...get().initialValues, ...data },
        }));
      },
      setIsCompleted: (isCompleted: boolean) => {
        set(() => ({ ...get(), isCompleted }));
      },
      reset: () => {
        set(() => ({
          ...get(),
          isCompleted: false,
          initialValues: INITIAL_NATURAL_INVESTOR_PROFILE,
        }));
      }
    }),
    {
      name: "natural-investor-profile-store",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
