import { create } from "zustand";
import { IGetPatrimoniesWithAccountRequest } from "../interfaces/request/patrimony.interface";

const INITIAL_VALUES_URL_PARAMS = {
	page: 1,
	size: 5,
};

const INITIAL_VALUES_BODY_REQUEST = {
	libreria: null,
	fechaHasta: null,
	codUsuario: null,
	codModulo: null,
	codOpcion: null,
};

interface State {
	urlParams: {
		page: number;
		size: number;
	};
	bodyRequest: IGetPatrimoniesWithAccountRequest;
}

interface Actions {
	setUrlParams: (data: Partial<State["urlParams"]>) => void;
	setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
	resetState: () => void;
}

export const usePatrimonyDataParams = create<State & Actions>()(
	(set, get) => ({
		urlParams: {
			...INITIAL_VALUES_URL_PARAMS,
		},
		bodyRequest: {
			...INITIAL_VALUES_BODY_REQUEST,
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
				urlParams: INITIAL_VALUES_URL_PARAMS,
				bodyRequest: INITIAL_VALUES_BODY_REQUEST,
			}));
		},
	})
);
