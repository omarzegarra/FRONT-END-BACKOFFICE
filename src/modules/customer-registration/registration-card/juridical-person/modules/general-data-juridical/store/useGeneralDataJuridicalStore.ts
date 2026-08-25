import { GENERAL_DATA_JURIDICAL_DEFAULT_VALUES } from "modules/customer-registration/registration-card/juridical-person/const";
import { persist, createJSONStorage } from "zustand/middleware";
import { GeneralDataJuridical } from "../schemas/general-data-juridical.schema";
import { create } from "zustand";

interface State {
	isCompleted: boolean;
	initialValues: GeneralDataJuridical;
}

interface Action {
	setIsCompleted: (isCompleted: boolean) => void;
	setInitialValues: (initialValues: Partial<GeneralDataJuridical>) => void;
	reset: () => void;
}

export const useGeneralDataJuridicalStore = create<State & Action>()(
	persist(
		(set, get) => ({
			isCompleted: false,
			initialValues: GENERAL_DATA_JURIDICAL_DEFAULT_VALUES,

			setIsCompleted: (isCompleted: boolean) => {
				set(() => ({ ...get(), isCompleted }));
			},

			setInitialValues: (newData: Partial<GeneralDataJuridical>) => {
				set(() => ({
					...get(),
					initialValues: { ...get().initialValues, ...newData },
				}));
			},

			reset: () => {
				set(() => ({
					...get(),
					isCompleted: false,
					initialValues: GENERAL_DATA_JURIDICAL_DEFAULT_VALUES,
				}));
			},
		}),
		{
			name: "general-data-juridical-store",
			storage: createJSONStorage(() => sessionStorage),
		}
	)
);