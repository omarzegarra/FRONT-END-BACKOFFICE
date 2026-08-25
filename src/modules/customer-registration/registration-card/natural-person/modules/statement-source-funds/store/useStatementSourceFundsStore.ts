import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { StatementSourceFundsSchema } from "../schema/statement-source-funds.schema";
import { INITIAL_VALUES_ORIGIN_FUNDS } from "../../../const";

interface State {
  isCompleted: boolean;
  initialValues: StatementSourceFundsSchema;
}

interface Action {
  setIsCompleted: (isCompleted: boolean) => void;
  setInitialValues: (
    initialValues: Partial<StatementSourceFundsSchema>
  ) => void;
  reset: () => void;
}

export const useStatementSourceFundsStore = create<State & Action>()(
  persist(
    (set, get) => ({
      isCompleted: false,
      initialValues: INITIAL_VALUES_ORIGIN_FUNDS,
      setIsCompleted: (isCompleted: boolean) => {
        set(() => ({ ...get(), isCompleted }));
      },
      setInitialValues: (newData: Partial<StatementSourceFundsSchema>) => {
        set(() => ({
          ...get(),
          initialValues: { ...get().initialValues, ...newData },
        }));
      },
      reset: () => {
        set(() => ({
          ...get(),
          isCompleted: false,
          initialValues: INITIAL_VALUES_ORIGIN_FUNDS,
        }));
      },
    }),
    {
      name: "statement-source-funds-data-store",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
