import { create } from "zustand";
import { AccountingEntriesSchema } from "../schema/accounting-close.schema";
import { FILTERS_ACCOUNTING_ENTRIES_DEFAULT } from "../const";

const INITIAL_VALUES_URL_PARAMS = {
	page: 1,
	size: 5,
};

interface State {
	urlParams: {
		page: number;
		size: number;
	};
	bodyRequest: AccountingEntriesSchema;
}

interface Actions {
	setUrlParams: (data: Partial<State["urlParams"]>) => void;
	setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
	resetState: () => void;
}

export const useAccountingCloseParams = create<State & Actions>()(
	(set, get) => ({
		urlParams: {
			...INITIAL_VALUES_URL_PARAMS,
		},
		bodyRequest: {
			...FILTERS_ACCOUNTING_ENTRIES_DEFAULT,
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
				bodyRequest: FILTERS_ACCOUNTING_ENTRIES_DEFAULT,
			}));
		},
	})
);
