import { create } from "zustand"
import { IFundExpDecisionResponse, IFundExpMethodResponse } from "modules/public-funds/modules/adm-fund-expiration/interfaces/fund-expiration.interface"

interface State {
    selectedDecision: IFundExpDecisionResponse | null
    selectedForm: IFundExpMethodResponse | null
}

interface Actions {
    setSelectedDecision: (decision: IFundExpDecisionResponse | null) => void
    setSelectedForm: (form: IFundExpMethodResponse | null) => void
    resetState: () => void
}

const INITIAL_STATE: State = {
    selectedDecision: null,
    selectedForm: null,
}

export const useDecisionManagementStore = create<State & Actions>()((set) => ({
    ...INITIAL_STATE,

    setSelectedDecision: (decision) => set({ selectedDecision: decision }),

    setSelectedForm: (form) => set({ selectedForm: form }),

    resetState: () => set({ ...INITIAL_STATE }),
}))
