import { IOrderApprovalFilter } from "modules/order-registration/interface/approval.interface";
import { create } from "zustand";

export const INITIAL_VALUES_URL_PARAMS = {
	page: 1,
	size: 5,
};

export const INITIAL_VALUES_BODY_REQUEST_APPROVAL = {
	codCliente: "0",
	codSecuencial: "0",
	idEstado: null,
	tipoAprobacion: "MA",
};

interface State {
	urlParams: {
		page: number;
		size: number;
	};
	bodyRequest: Omit<IOrderApprovalFilter, "params" | "usuario">
}

interface Actions {
	setUrlParams: (data: Partial<State["urlParams"]>) => void;
	setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
	resetState: () => void;
}

export const useTableApprovalParams = create<State & Actions>()(
	(set, get) => ({
		urlParams: {
			...INITIAL_VALUES_URL_PARAMS,
		},
		bodyRequest: {
			...INITIAL_VALUES_BODY_REQUEST_APPROVAL,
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
				bodyRequest: INITIAL_VALUES_BODY_REQUEST_APPROVAL,
			}));
		},
	})
);
