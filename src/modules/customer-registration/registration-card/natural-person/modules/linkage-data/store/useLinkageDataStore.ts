import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { INITIAL_VALUES_LINKAGE } from "../../../const";
import { LinkageDataSchema } from "../schema/linkage-data.schema";

interface State {
  isCompleted: boolean;
  initialValues: LinkageDataSchema;
}

interface Action {
  setIsCompleted: (isCompleted: boolean) => void;
  setInitialValues: (initialValues: Partial<LinkageDataSchema>) => void;
  reset: () => void;
}

export const useLinkageDataStore = create<State & Action>()(
  persist(
    (set, get) => ({
      isCompleted: false,
      initialValues: INITIAL_VALUES_LINKAGE,
      setIsCompleted: (isCompleted: boolean) => {
        set(() => ({ ...get(), isCompleted }));
      },
      setInitialValues: (newData: Partial<LinkageDataSchema>) => {
        set(() => ({
          ...get(),
          initialValues: { ...get().initialValues, ...newData },
        }));
      },
      reset: () => {
        set(() => ({
          ...get(),
          isCompleted: false,
          initialValues: INITIAL_VALUES_LINKAGE,
        }));
      },
    }),
    {
      name: "linkage-data-store",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
