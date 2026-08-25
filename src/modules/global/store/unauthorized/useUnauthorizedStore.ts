import { create } from "zustand";

interface State {
  isUnauthorized: boolean;
  message: string;
}

interface Actions {
  setUnauthorized: (isUnauthorized: boolean, message?: string) => void;
  resetUnauthorized: () => void;
}

export const useUnauthorizedStore = create<State & Actions>((set) => ({
  isUnauthorized: false,
  message: "",

  setUnauthorized: (isUnauthorized: boolean, message?: string) =>
    set({
      isUnauthorized,
      message: message ?? (isUnauthorized ? "Tu sesión ha expirado." : ""),
    }),

  resetUnauthorized: () =>
    set({
      isUnauthorized: false,
      message: "",
    }),
}));

