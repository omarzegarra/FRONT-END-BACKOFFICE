import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { TermsAndConditionsSchema } from "../schema/termsAndConditions.schema";

interface State {
	isCompleted: boolean;
	initialValues: TermsAndConditionsSchema;
}

interface Action {
	setInitialState: (data: Partial<TermsAndConditionsSchema>) => void;
	setIsCompleted: (isCompleted: boolean) => void;
	reset: () => void;
}

const initialValues = {
	addons: false,
	policy: false,

};

export const useTermsAndConditionsStore = create<State & Action>()(
	persist(
		(set, get) => ({
			isCompleted: false,
			initialValues,
			setInitialState: (newData: Partial<TermsAndConditionsSchema>) => {
				set(() => ({ ...get(), initialValues: { ...get().initialValues, ...newData } }));
			},
			setIsCompleted: (isCompleted: boolean) => {
				set(() => ({ ...get(), isCompleted }));
			},
			reset: () => {
				set(() => ({ ...get(), isCompleted: false, initialValues }));
			},
		}),
		{
			name: "terms-and-conditions-store",
			storage: createJSONStorage(() => sessionStorage),
		}
	)
);
