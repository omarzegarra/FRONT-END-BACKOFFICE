import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { MenuSchema, OptionSchema } from "../schemas/module.schema";

interface State {
  moduleSelected: {code: number | null, title: string | null, path: string | null, pathName: string | null} | null;
  menuOptions: MenuSchema[];
  menuSelected: {code: number | null, title: string | null} | null;
  options: OptionSchema[];
  optionsSelected: OptionSchema[];
  showSubMenu: boolean
};

interface Actions {
  getModule: () =>  {code: number | null, title: string | null} | null;
  setModule: (neModule: number, title: string, path: string, pathName: string) => void;
  getMenuOptions: () => MenuSchema[];
  setMenuOptions: (options: MenuSchema[]) => void;
  setMenuSelected: (id: number, title: string) => void;
  setOptions: (options: OptionSchema[]) => void;
  getOptionsSelected: () => OptionSchema[];
  setOptionsSelected: (options: OptionSchema[]) => void;
  reset: () => void;
  setShowSubMenu: (isActive: boolean) => void;
};

const initialValues = {
  moduleSelected: null,
  menuOptions: [],
  menuSelected: null,
  options: [],
  optionsSelected: [],
  showSubMenu: false,
}

export const useNavigationStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      ...get(),
      ...initialValues,
      showSubMenu: false,
      getModule():  {code: number | null, title: string | null} | null {
        return get().moduleSelected
      },
      setModule: (newModule: number, title: string, path: string, pathName: string) => {
        set(() => ({ ...get(), moduleSelected: {code: newModule, title, path, pathName } }))
      },
      getMenuOptions(): MenuSchema[] {
        return get().menuOptions
      },
      setMenuOptions: (options: MenuSchema[]) => {
        set(() => ({ ...get(), menuOptions: options }))
      },
      setMenuSelected: (id: number, title: string) => {
        set(() => ({ ...get(), menuSelected: {code:id, title: title} }))
      },
      setOptions: (options: OptionSchema[]) => {
        set(() => ({ ...get(), options: options }))
      },
      getOptionsSelected: () => {
        return get().optionsSelected
      },
      setOptionsSelected: (options: OptionSchema[]) => {
        set(() => ({ ...get(), optionsSelected: options }))
      },
      setShowSubMenu: (isActive: boolean) => {
        set(() => ({ ...get(), showSubMenu: isActive }))
      },
      reset: () => {
        set(() => ({ ...initialValues }))
      }
    }),
    {
      name: "navigation-storage",
			storage: createJSONStorage(() => sessionStorage),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.showSubMenu = false;
        }
      },
    },
  )
);