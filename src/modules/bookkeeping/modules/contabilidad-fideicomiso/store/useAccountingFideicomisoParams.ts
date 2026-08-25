import { create } from "zustand";
import { FILTERS_ACCOUNTING_FIDEICOMISO_DEFAULT, INITIAL_VALUES_URL_PARAMS } from "../const";
import { Actions, State } from "../interface/store.interface";

export const useAccountingFideicomisoParamsStore = create<State & Actions>()(
	(set, get) => ({
		urlParams: {
			...INITIAL_VALUES_URL_PARAMS,
		},
		bodyRequest: {
			...FILTERS_ACCOUNTING_FIDEICOMISO_DEFAULT,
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
				bodyRequest: FILTERS_ACCOUNTING_FIDEICOMISO_DEFAULT,
			}));
		},
	})
);
