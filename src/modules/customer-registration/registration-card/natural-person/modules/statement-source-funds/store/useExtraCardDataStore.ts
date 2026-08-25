

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { StatementSourceFundsSchema } from "../schema/statement-source-funds.schema";
import { INITIAL_VALUES_EXTRA_DATA_COMPANY, INITIAL_VALUES_ORIGIN_FUNDS } from "../../../const";
import { ExtraCardDataSchema } from "../../extra-card-data/schema/extraCardData.schema";

interface State {
  isCompleted: boolean;
  initialValues: ExtraCardDataSchema;
}

interface Action {
  setIsCompleted: (isCompleted: boolean) => void;
  setInitialValues: (
    initialValues: Partial<ExtraCardDataSchema>
  ) => void;
  reset: () => void;
}

export const useExtraCardDataStore = create<State & Action>()(
  persist(
    (set, get) => ({
      isCompleted: false,
      initialValues: INITIAL_VALUES_EXTRA_DATA_COMPANY,
      setIsCompleted: (isCompleted: boolean) => {
        set(() => ({ ...get(), isCompleted }));
      },
      setInitialValues: (newData: Partial<ExtraCardDataSchema>) => {
        set(() => ({
          ...get(),
          initialValues: { ...get().initialValues, ...newData },
        }));
      },
      reset: () => {
        set(() => ({
          ...get(),
          isCompleted: false,
          initialValues: INITIAL_VALUES_EXTRA_DATA_COMPANY,
        }));
      },
    }),
    {
      name: "extra-card-data-store",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
