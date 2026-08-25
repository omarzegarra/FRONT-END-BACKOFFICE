import { create } from "zustand";

const INITIAL_VALUES_URL_PARAMS = {
	page: 1,
	size: 5,
};

interface State {
	urlParams: {
		page: number;
		size: number;
	};
}

interface Actions {
	setUrlParams: (data: Partial<State["urlParams"]>) => void;
	resetState: () => void;
}

export const useLogsParamsStore = create<State & Actions>()(
	(set, get) => ({
		urlParams: {
			...INITIAL_VALUES_URL_PARAMS,
		},
		setUrlParams: (newData: Partial<State["urlParams"]>) => {
			const newInitialValues = { ...get().urlParams, ...newData };
			set(() => ({ ...get(), urlParams: newInitialValues }));
		},
		resetState: () => {
			set(() => ({
				...get(),
				urlParams: INITIAL_VALUES_URL_PARAMS,
			}));
		},
	})
);
