import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { DEFAULT_LINKAGE_CORIL_VALUES } from "../../../const";
import { LinkageDataCorilSchema } from "../schema/linkage-data-coril.schema";

interface State {
	isCompleted: boolean;
	initialValues: LinkageDataCorilSchema;
}

interface Action {
	setIsCompleted: (isCompleted: boolean) => void;
	setInitialValues: (initialValues: Partial<LinkageDataCorilSchema>) => void;
	reset: () => void;
}

export const useLinkageCorilStore = create<State & Action>()(
	persist(
		(set, get) => ({
			isCompleted: false,
			initialValues: DEFAULT_LINKAGE_CORIL_VALUES,

			setIsCompleted: (isCompleted: boolean) => {
				set(() => ({ ...get(), isCompleted }));
			},

			setInitialValues: (newData: Partial<LinkageDataCorilSchema>) => {
				set(() => ({
					...get(),
					initialValues: { ...get().initialValues, ...newData },
				}));
			},

			reset: () => {
				set(() => ({
					...get(),
					isCompleted: false,
					initialValues: DEFAULT_LINKAGE_CORIL_VALUES,
				}));
			},
		}),
		{
			name: "linkage-coril-data-store",
			storage: createJSONStorage(() => sessionStorage),
		}
	)
);