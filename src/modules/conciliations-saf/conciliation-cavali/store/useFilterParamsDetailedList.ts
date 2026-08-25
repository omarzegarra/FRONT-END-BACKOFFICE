import { create } from "zustand";

export const INITIAL_VALUES_URL = {
  page: 1,
  size: 5,
};

interface State {
  urlParams: {
    page: number;
    size: number;
  };
}

interface Actions {
  setUrlParams: (data: Partial<State["urlParams"]>) => void
}

export const useFilterParamsDetailedList = create<State & Actions>()(
  (set, get) => ({
    urlParams: {
      ...INITIAL_VALUES_URL
    },
    setUrlParams: (newData: Partial<State["urlParams"]>) => {
      const newInitialValues = { ...get().urlParams, ...newData };
      set(() => ({ ...get(), urlParams: newInitialValues }));
    },
  })
)