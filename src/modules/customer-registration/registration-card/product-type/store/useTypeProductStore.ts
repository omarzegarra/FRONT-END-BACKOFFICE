import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { TypeProductSchema } from "../schema/typeProduct.schema";

interface State {
  isCompleted: boolean;
  initialValues: TypeProductSchema;
}

interface Action {
  setInitialState: (data: Partial<TypeProductSchema>) => void;
  setIsCompleted: (isCompleted: boolean) => void;
  reset: () => void;
}

export const useTypeProductStore = create<State & Action>()(
  persist(
    (set, get) => ({
      isCompleted: false,
      initialValues: {
        typeProduct: "",
      },
      setInitialState: (newData: Partial<TypeProductSchema>) => {
        set(() => ({ ...get(), initialValues: { ...get().initialValues, ...newData } }));
      },
      setIsCompleted: (isCompleted: boolean) => {
        set(() => ({ ...get(), isCompleted }));
      },
      reset: () => {
        set(() => ({ ...get(), isCompleted: false, initialValues: { typeProduct: "" } }));
      },
    }),
    {
      name: "type-product-store",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
