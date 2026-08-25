import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { IIdentificationData } from "../schema/identification-data.schema";
import { DEFAULT_IDENTIFICATION_PATRIMONY } from "../../../const";

interface State {
	isCompleted: boolean;
	initialValues: IIdentificationData;
}

interface Action {
	setIsCompleted: (isCompleted: boolean) => void;
	setInitialValues: (initialValues: Partial<IIdentificationData>) => void;
	reset: () => void;
}

export const useIdentificationPatrimonyStore = create<State & Action>()(
	persist(
		(set, get) => ({
			isCompleted: false,
			initialValues: DEFAULT_IDENTIFICATION_PATRIMONY,

			setIsCompleted: (isCompleted: boolean) => {
				set(() => ({ ...get(), isCompleted }));
			},

			setInitialValues: (newData: Partial<IIdentificationData>) => {
				set(() => ({
					...get(),
					initialValues: { ...get().initialValues, ...newData },
				}));
			},

			reset: () => {
				set(() => ({
					...get(),
					isCompleted: false,
					initialValues: DEFAULT_IDENTIFICATION_PATRIMONY,
				}));
			},
		}),
		{
			name: "identification-patrimony-store",
			storage: createJSONStorage(() => sessionStorage),
		}
	)
);