import { UserSchema } from "modules/auth/schema/login.schema";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface State {
  email: string;
  code: string;
  fullname: string;
  user: string;
  environment: string;
  isLogged: boolean;
  auth: string;
};

interface Actions {
  setInitialValues: (data:  Partial<State>) => void;
  reset: () => void;
};

const initialValues = {
  email: "",
  code: "",
  fullname: "",
  user: "",
  environment: "",
  isLogged: false,
  auth: "",
}


export const useAuthStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      ...get(),
      ...initialValues,

      setInitialValues: (newData: Partial<UserSchema>) => {
        set(() => ({ ...get(), ...newData }));
      },
      reset: () => {
        sessionStorage.removeItem("auth-storage");
        set(initialValues);
      },
    }),
    {
      name: "auth-storage",
			storage: createJSONStorage(() => sessionStorage),
    }
  )
);