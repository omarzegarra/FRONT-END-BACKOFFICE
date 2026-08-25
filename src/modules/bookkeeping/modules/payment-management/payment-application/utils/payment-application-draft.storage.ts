import { PaymentApplicationDraft } from "../interfaces/payment-application-draft.interface";

const STORAGE_PREFIX = 'payment-application-draft:';

const buildKey = (idRegistro: number | string) => `${STORAGE_PREFIX}${idRegistro}`;

export const savePaymentApplicationDraft = (draft: PaymentApplicationDraft) => {
	if (typeof window === 'undefined') {
		return;
	}

	sessionStorage.setItem(buildKey(draft.idRegistro), JSON.stringify(draft));
};

export const getPaymentApplicationDraft = (idRegistro: number | string) => {
	if (typeof window === 'undefined') {
		return null;
	}

	const raw = sessionStorage.getItem(buildKey(idRegistro));
	if (!raw) {
		return null;
	}

	try {
		return JSON.parse(raw) as PaymentApplicationDraft;
	} catch {
		return null;
	}
};

export const clearPaymentApplicationDraft = (idRegistro: number | string) => {
	if (typeof window === 'undefined') {
		return;
	}

	sessionStorage.removeItem(buildKey(idRegistro));
};