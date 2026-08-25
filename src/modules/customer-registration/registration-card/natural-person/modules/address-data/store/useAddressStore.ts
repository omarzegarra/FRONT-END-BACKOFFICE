import { create } from "zustand";
import { AddresDataSchema } from "../schema/addres-data.schema";
import { createJSONStorage, persist } from "zustand/middleware";
import { INITITAL_VALUES_ADDRESS } from "../../../const";

interface State {
  isCompleted: boolean;
  initialValues: AddresDataSchema;
}

interface Action {
  setIsCompleted: (isCompleted: boolean) => void;
  setInitialValues: (initialValues: Partial<AddresDataSchema>) => void;
  reset: () => void;
}

export const useAddressDataStore = create<State & Action>()(
  persist(
    (set, get) => ({
      isCompleted: false,
      initialValues: INITITAL_VALUES_ADDRESS,
      setIsCompleted: (isCompleted: boolean) => {
        set(() => ({ ...get(), isCompleted }));
      },
      setInitialValues: (newData: Partial<AddresDataSchema>) => {
        set(() => ({
          ...get(),
          initialValues: { ...get().initialValues, ...newData },
        }));
      },
      reset: () => {
        set(() => ({
          ...get(),
          isCompleted: false,
          initialValues: INITITAL_VALUES_ADDRESS,
        }));
      },
    }),
    {
      name: "adddress-data-store",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
