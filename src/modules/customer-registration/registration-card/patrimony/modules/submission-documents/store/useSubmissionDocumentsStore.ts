import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { SubmissionDocumentsSchema } from "../schema/submission-documents.schema";

interface State {
	isCompleted: boolean;
	initialValues: SubmissionDocumentsSchema;
}

interface Action {
	setIsCompleted: (isCompleted: boolean) => void;
	setInitialValues: (initialValues: Partial<SubmissionDocumentsSchema>) => void;
	reset: () => void;
}

export const useSubmissionDocumentsStore = create<State & Action>()(
	persist(
		(set, get) => ({
			isCompleted: false,
			initialValues: {
				presentationOrders: [],
				stateInversion: [],
			},
			setIsCompleted: (isCompleted: boolean) => {
				set(() => ({ ...get(), isCompleted }));
			},

			setInitialValues: (newData: Partial<SubmissionDocumentsSchema>) => {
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
						presentationOrders: [],
						stateInversion: [],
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