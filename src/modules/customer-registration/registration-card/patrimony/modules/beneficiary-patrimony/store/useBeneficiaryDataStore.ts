
import { DEFAULT_FORM_BENEFICIARY_PATRIMONY } from "modules/customer-registration/registration-card/juridical-person/const";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { BeneficiaryPatrimonyDataSchema } from "../schema/beneficiary.schema";


interface State {
	isCompleted: boolean;
	beneficiaries: BeneficiaryPatrimonyDataSchema[];
}

interface Action {
	setIsCompleted: (isCompleted: boolean) => void;
	setBeneficiaries: (beneficiaries: BeneficiaryPatrimonyDataSchema[]) => void;
	reset: () => void;
}

export const useBeneficiaryPatrimonyDataStore = create<State & Action>()(
	persist(
		(set, get) => ({
			isCompleted: false,
			beneficiaries: [{ ...DEFAULT_FORM_BENEFICIARY_PATRIMONY }],

			setIsCompleted: (isCompleted: boolean) => {
				set(() => ({ ...get(), isCompleted }));
			},

			setBeneficiaries: (newData: BeneficiaryPatrimonyDataSchema[]) => {
				set(() => ({
					...get(),
					beneficiaries: [...newData],
				}));
			},

			reset: () => {
				set(() => ({
					...get(),
					isCompleted: false,
					beneficiaries: [{ ...DEFAULT_FORM_BENEFICIARY_PATRIMONY }],
				}));
			},
		}),
		{
			name: "beneficiary-data-patrimony-store",
			storage: createJSONStorage(() => sessionStorage),
		}
	)
);