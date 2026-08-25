import { create } from "zustand";

interface Codes {
	companyCode: number | null;
	letterCode: number | null;
	startDay?: string | null;
}

interface CustodyStore {
	initialCodes: Codes;
	setCodes: (codes: Codes) => void;
	resetCodes: () => void;
}

export const useQueryParamsLetterStore = create<CustodyStore>((set) => ({
	initialCodes: {
		companyCode: 0,
		letterCode: 0,
		startDay: null
	},
	setCodes: (codes) => {
		set({ initialCodes: codes });
	},
	resetCodes: () => {
		set({ initialCodes: { companyCode: 0, letterCode: 0, startDay: "" } });
	},
}));