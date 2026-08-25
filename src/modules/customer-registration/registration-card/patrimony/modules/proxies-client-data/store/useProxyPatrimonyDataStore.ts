import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { ProxyPatrimonyDataSchema } from "../schema/proxy.schema";
import { DEFAULT_PROXY_PATRIMONY_VALUES } from "../../../const";

interface State {
	isCompleted: boolean;
	proxies: ProxyPatrimonyDataSchema[];
}

interface Action {
	setIsCompleted: (isCompleted: boolean) => void;
	setProxies: (proxies: ProxyPatrimonyDataSchema[]) => void;
	reset: () => void;
}

export const useProxyPatrimonyDataStore = create<State & Action>()(
	persist(
		(set, get) => ({
			isCompleted: false,
			proxies: [{ ...DEFAULT_PROXY_PATRIMONY_VALUES }],

			setIsCompleted: (isCompleted: boolean) => {
				set(() => ({ ...get(), isCompleted }));
			},

			setProxies: (newData: ProxyPatrimonyDataSchema[]) => {
				set(() => ({
					...get(),
					proxies: [...newData],
				}));
			},

			reset: () => {
				set(() => ({
					...get(),
					isCompleted: false,
					proxies: [{ ...DEFAULT_PROXY_PATRIMONY_VALUES }],
				}));
			},
		}),
		{
			name: "proxy-patrimony-data-store",
			storage: createJSONStorage(() => sessionStorage),
		}
	)
);