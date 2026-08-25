import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Account } from "../schema/origin-funds.schema";

interface IInitialValues {
	accounts: Account[];
	originFunds: string[];
}

interface State {
	isCompleted: boolean;
	initialValues: IInitialValues;
}

interface Action {
	setIsCompleted: (isCompleted: boolean) => void;
	setInitialValues: (initialValues: Partial<IInitialValues>) => void;
	reset: () => void;
}

export const useOriginFundsStore = create<State & Action>()(
	persist(
		(set, get) => ({
			isCompleted: false,
			initialValues: {
				accounts: [],
				originFunds: [],
			},
			setIsCompleted: (isCompleted: boolean) => {
				set(() => ({ ...get(), isCompleted }));
			},

			setInitialValues: (newData: Partial<IInitialValues>) => {
				set(() => ({
					...get(),
					initialValues: { ...get().initialValues, ...newData },
				}));
			},

			reset: () => {
				set(() => ({
					...get(),
					isCompleted: false,
					initialValues: {
						accounts: [],
						originFunds: [],
					},
				}));
			},
		}),
		{
			name: "origin-funds-store",
			storage: createJSONStorage(() => sessionStorage),
		}
	)
);