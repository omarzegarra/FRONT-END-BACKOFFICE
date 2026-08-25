import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { DEFAULT_PROXY_POWER_VALUES } from "../../../const";
import { ProxyPowerSchema } from "../schema/power-proxy.schema";

interface State {
	isCompleted: boolean;
	initialValues: ProxyPowerSchema;
}

interface Action {
	setIsCompleted: (isCompleted: boolean) => void;
	setInitialValues: (initialValues: Partial<ProxyPowerSchema>) => void;
	reset: () => void;
}

export const useProxyPowerStore = create<State & Action>()(
	persist(
		(set, get) => ({
			isCompleted: false,
			initialValues: DEFAULT_PROXY_POWER_VALUES,

			setIsCompleted: (isCompleted: boolean) => {
				set(() => ({ ...get(), isCompleted }));
			},

			setInitialValues: (newData: Partial<ProxyPowerSchema>) => {
				set(() => ({
					...get(),
					initialValues: { ...get().initialValues, ...newData },
				}));
			},

			reset: () => {
				set(() => ({
					...get(),
					isCompleted: false,
					initialValues: DEFAULT_PROXY_POWER_VALUES,
				}));
			},
		}),
		{
			name: "proxy-power-data-store",
			storage: createJSONStorage(() => sessionStorage),
		}
	)
);