import { persist, createJSONStorage } from "zustand/middleware";
import { ProxyDataForm } from "../schemas/proxy.schema";
import { create } from "zustand";

export interface ProxyDataJuridical {
    id: string;
    status: string;
    data: ProxyDataForm;
}

interface State {
    isCompleted: boolean;
    initialValues: ProxyDataJuridical[];
}

interface Action {
    setIsCompleted: (isCompleted: boolean) => void;
    setInitialValues: (values: ProxyDataJuridical[]) => void;
    reset: () => void;
}

export const useProxyDataJuridicalStore = create<State & Action>()(
    persist(
        (set, get) => ({
            isCompleted: false,
            initialValues: [],

            setIsCompleted: (isCompleted) => {
                set({ isCompleted });
            },

            setInitialValues: (values) => {
                set({ initialValues: values });
            },
           
            reset: () => {
                set({
                    isCompleted: false,
                    initialValues: [],
                });
            },
        }),
        {
            name: "proxy-data-juridical-store",
            storage: createJSONStorage(() => sessionStorage),
        }
    )
);