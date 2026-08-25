import { persist, createJSONStorage } from "zustand/middleware";
import { create } from "zustand";
import { BeneficiaryDataForm } from "../schemas/beneficiary-data.schema";

export interface BeneficiaryDataJuridical {
    id: string;
    status: string;
    data: BeneficiaryDataForm;
}

interface State {
    isCompleted: boolean;
    initialValues: BeneficiaryDataJuridical[];
}

interface Action {
    setIsCompleted: (isCompleted: boolean) => void;
    setInitialValues: (values: BeneficiaryDataJuridical[]) => void;
    reset: () => void;
}

export const useBeneficiaryDataStore = create<State & Action>()(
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
            name: "beneficiary-juridica-data-store",
            storage: createJSONStorage(() => sessionStorage),
        }
    )
);