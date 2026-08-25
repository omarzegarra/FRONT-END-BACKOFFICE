import { create } from "zustand";
import { DEFAULT_VALUES_FILTER_REFRENDO } from "../const";
import { RefrendoMasiveSchema } from "../schema/refrendo-masive.schema";

export const URL_PARAMS_REFRENDO = {
	page: 1,
	size: 5,
};

interface State {
	urlParams: {
		page: number;
		size: number;
	};
	bodyRequest: RefrendoMasiveSchema;
}

interface Actions {
	setUrlParams: (data: Partial<State["urlParams"]>) => void;
	setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
	resetState: () => void;
}

export const useRefrendoMasiveParams = create<State & Actions>()(
	(set, get) => ({
		urlParams: {
			...URL_PARAMS_REFRENDO,
		},
		bodyRequest: {
			...DEFAULT_VALUES_FILTER_REFRENDO,
		},
		setUrlParams: (newData: Partial<State["urlParams"]>) => {
			const newInitialValues = { ...get().urlParams, ...newData };
			set(() => ({ ...get(), urlParams: newInitialValues }));
		},
		setBodyRequest: (newData: Partial<State["bodyRequest"]>) => {
			const newInitialValues = { ...get().bodyRequest, ...newData };
			set(() => ({ ...get(), bodyRequest: newInitialValues }));
		},
		resetState: () => {
			set(() => ({
				...get(),
				urlParams: URL_PARAMS_REFRENDO,
				bodyRequest: DEFAULT_VALUES_FILTER_REFRENDO,
			}));
		},
	})
);
