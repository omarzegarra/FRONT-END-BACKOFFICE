import { create } from "zustand";

interface State {
  isLoading: boolean;
}

interface Actions {
  setLoader: (isLoading: boolean) => void;
}

const initialValues = {
  isLoading: false,
};

export const useLoaderStore = create<State & Actions>()((set, get) => ({
  ...get(),
  ...initialValues,
  setLoader: (loading: boolean) => set({ isLoading: loading }),
}));
