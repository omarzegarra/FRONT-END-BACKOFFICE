import { create } from "zustand";

const INITIAL_VALUES_URL_PARAMS = {
	page: 1,
	size: 5,
	showAll: false,
	broker: '' as '' | 'L' | 'V',
	tipo: '' as '' | 'compras' | 'ventas',
	tipoAccion: '' as '' | 'AC' | 'COUPA',
};

interface State {
	urlParams: {
		page: number;
		size: number;
		showAll: boolean;
		broker: '' | 'L' | 'V';
		tipo: '' | 'compras' | 'ventas';
		tipoAccion: '' | 'AC' | 'COUPA';
	};
}

interface Actions {
	setUrlParams: (data: Partial<State["urlParams"]>) => void;
	resetState: () => void;
}

export const useOrderViewerParams = create<State & Actions>()(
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
