import { create } from "zustand";
import { RiskReportSchema } from "../schemas/risk-report.schema";

const INITIAL_VALUES_URL_PARAMS = {
	page: 1,
	size: 5,
	orderColumn: null,
	orderDirection: null,
};

const INITIAL_VALUES_BODY_REQUEST = {
	date: new Date().toLocaleDateString('en-GB').replace(/\//g, '-'),
};

interface State {
	urlParams: {
		page: number;
		size: number;
		orderColumn: string | null;
		orderDirection: string | null;
	};
	bodyRequest: RiskReportSchema;
}

interface Actions {
	setUrlParams: (data: Partial<State["urlParams"]>) => void;
	setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
	resetState: () => void;
	resetUrlParams: () => void;
}

export const useRiskReportParams = create<State & Actions>()(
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
		resetUrlParams: () => {
			set(() => ({
				...get(),
				urlParams: INITIAL_VALUES_URL_PARAMS,
			}));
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
