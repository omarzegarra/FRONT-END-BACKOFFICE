import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { ContactDataSchema } from "../schema/contac.schema";
import { DEFAULT_CONTACT_DATA } from "../../../const";

interface State {
	isCompleted: boolean;
	initialValues: ContactDataSchema;
}

interface Action {
	setIsCompleted: (isCompleted: boolean) => void;
	setInitialValues: (initialValues: Partial<ContactDataSchema>) => void;
	reset: () => void;
}

export const useContactDataStore = create<State & Action>()(
	persist(
		(set, get) => ({
			isCompleted: false,
			initialValues: DEFAULT_CONTACT_DATA,

			setIsCompleted: (isCompleted: boolean) => {
				set(() => ({ ...get(), isCompleted }));
			},

			setInitialValues: (newData: Partial<ContactDataSchema>) => {
				set(() => ({
					...get(),
					initialValues: { ...get().initialValues, ...newData },
				}));
			},

			reset: () => {
				set(() => ({
					...get(),
					isCompleted: false,
					initialValues: DEFAULT_CONTACT_DATA,
				}));
			},
		}),
		{
			name: "contact-data-store",
			storage: createJSONStorage(() => sessionStorage),
		}
	)
);