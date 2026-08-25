import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { INITIAL_VALUES_PROXY_DATA_NATURAL } from "../../../const";
import { ProxyDataNaturalSchema } from "../schema/proxy-data-natura.schema";

interface State {
	isCompleted: boolean;
	initialValues: ProxyDataNaturalSchema;
}

interface Action {
	setIsCompleted: (isCompleted: boolean) => void;
	setInitialValues: (initialValues: Partial<ProxyDataNaturalSchema>) => void;
	reset: () => void;
}

export const useProxyDataNaturalStore = create<State & Action>()(
	persist(
		(set, get) => ({
			isCompleted: false,
			initialValues: INITIAL_VALUES_PROXY_DATA_NATURAL,
			setIsCompleted: (isCompleted: boolean) => {
				set(() => ({ ...get(), isCompleted }));
			},
			setInitialValues: (newData: Partial<ProxyDataNaturalSchema>) => {
				set(() => ({
					...get(),
					initialValues: { ...get().initialValues, ...newData },
				}));
			},
			reset: () => {
				set(() => ({
					...get(),
					isCompleted: false,
					initialValues: INITIAL_VALUES_PROXY_DATA_NATURAL,
				}));
			},
		}),
		{
			name: "proxy-data-natural-store",
			storage: createJSONStorage(() => sessionStorage),
		}
	)
);
