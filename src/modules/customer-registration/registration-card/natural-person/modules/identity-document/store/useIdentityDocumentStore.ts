import { create } from "zustand";
import { IdentityDocumentSchema } from "../schema/identity-document.schema";
import { createJSONStorage, persist } from "zustand/middleware";

interface State {
  isCompleted: boolean;
  initialValues: IdentityDocumentSchema;
}

interface Action {
  setIsCompleted: (isCompleted: boolean) => void;
  setInitialValues: (initialValues: Partial<IdentityDocumentSchema>) => void;
  reset: () => void;
}

export const useIdentityDocumentStore = create<State & Action>()(
  persist(
    (set, get) => ({
      isCompleted: false,
      initialValues: {
        front: "",
        back: "",
      },
      setInitialValues: (newData: Partial<IdentityDocumentSchema>) => {
        set(() => ({
          ...get(),
          initialValues: { ...get().initialValues, ...newData },
        }));
      },
      setIsCompleted: (isCompleted: boolean) => {
        set(() => ({ ...get(), isCompleted }));
      },
      reset: () => {
        set(() => ({
          ...get(),
          isCompleted: false,
          initialValues: {
            front: "",
            back: "",
          },
        }));
      },
    }),
    {
      name: "identity-document-store",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
