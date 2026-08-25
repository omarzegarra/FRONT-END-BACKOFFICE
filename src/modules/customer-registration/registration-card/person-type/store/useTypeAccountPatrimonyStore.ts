import { create } from "zustand";
import { TypeAccountSchemaPatrimony } from "../schema/typeAccount.schema";
import { createJSONStorage, persist } from "zustand/middleware";

interface State {
  isCompleted: boolean;
  initialValues: TypeAccountSchemaPatrimony;
};

interface Action {
  setIsCompleted: (isCompleted: boolean) => void;
  setInitialValues: (data: Partial<TypeAccountSchemaPatrimony>) => void;
  reset: () => void;
};

export const useTypeAccountPatrimonyStore = create<State & Action>()(
  persist(
    (set, get) => ({
      isCompleted: false,
      initialValues: {
        typeAccount: "",
        typeOption: "",
      },
      setIsCompleted: (isCompleted: boolean) => {
        set(() => ({ ...get(), isCompleted }));
      },
      setInitialValues: (newData: Partial<TypeAccountSchemaPatrimony>) => {
        set(() => ({ ...get(), initialValues: { ...get().initialValues, ...newData } }));
      },
      reset: () => {
        set(() => ({
          ...get(),
          isCompleted: false,
          initialValues: {
            typeAccount: "",
            typeOption: "",
          }
        }));
      }
    }),
    {
      name: "type-account-patrimony-store",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);