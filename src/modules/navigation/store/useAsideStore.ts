import { create } from "zustand";

interface State {
  isSideMenuOpen: boolean;
};

interface Actions {
  toggleSideMenu: () => void;
};

export const asideStore = create<State & Actions>()((set) => ({
  isSideMenuOpen: false,
  toggleSideMenu: () => set((state) => ({ isSideMenuOpen: !state.isSideMenuOpen })),
}))