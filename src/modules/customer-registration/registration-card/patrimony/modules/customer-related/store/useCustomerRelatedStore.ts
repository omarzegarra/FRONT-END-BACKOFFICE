import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { DEFAULT_RELATED_PERSON_VALUES } from "../../../const";
import { RelatedPersonSchema } from "../schema/customer-related.schema";

interface State {
	isCompleted: boolean;
	relations: RelatedPersonSchema[];
}

interface Action {
	setIsCompleted: (isCompleted: boolean) => void;
	setInitialValues: (proxies: RelatedPersonSchema[]) => void;
	reset: () => void;
}

export const useCustomerRelatedStore = create<State & Action>()(
	persist(
		(set, get) => ({
			isCompleted: false,
			relations: [{ ...DEFAULT_RELATED_PERSON_VALUES }],

			setIsCompleted: (isCompleted: boolean) => {
				set(() => ({ ...get(), isCompleted }));
			},

			setInitialValues: (newData: RelatedPersonSchema[]) => {
				set(() => ({
					...get(),
					relations: [...newData],
				}));
			},

			reset: () => {
				set(() => ({
					...get(),
					isCompleted: false,
					relations: [{ ...DEFAULT_RELATED_PERSON_VALUES }],
				}));
			},
		}),
		{
			name: "customer-related-data-store",
			storage: createJSONStorage(() => sessionStorage),
		}
	)
);