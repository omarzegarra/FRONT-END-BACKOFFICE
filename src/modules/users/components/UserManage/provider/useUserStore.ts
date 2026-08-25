import { IUser } from "modules/users/interfaces/user-interface";
import { create } from "zustand";

interface State {
  user: IUser | null;
}

interface Actions {
  setUser: (user: IUser) => void;
}

export const useUserStore = create<State & Actions>()((set) => ({
  user: null,
  setUser: (user) => set({ user }),
}));
