import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { InvestmentEvaluationSchema } from "../schema/investor-profile.schema";
import { DEFAULT_INVESTMENT_VALUES } from "../../../const";

interface State {
	isCompleted: boolean;
	initialValues: InvestmentEvaluationSchema;
}

interface Action {
	setIsCompleted: (isCompleted: boolean) => void;
	setInitialValues: (initialValues: Partial<InvestmentEvaluationSchema>) => void;
	reset: () => void;
}

export const useInvestorProfileStore = create<State & Action>()(
	persist(
		(set, get) => ({
			isCompleted: false,
			initialValues: DEFAULT_INVESTMENT_VALUES,

			setIsCompleted: (isCompleted: boolean) => {
				set(() => ({ ...get(), isCompleted }));
			},

			setInitialValues: (newData: Partial<InvestmentEvaluationSchema>) => {
				set(() => ({
					...get(),
					initialValues: { ...get().initialValues, ...newData },
				}));
			},

			reset: () => {
				set(() => ({
					...get(),
					isCompleted: false,
					initialValues: DEFAULT_INVESTMENT_VALUES,
				}));
			},
		}),
		{
			name: "contact-data-store",
			storage: createJSONStorage(() => sessionStorage),
		}
	)
);