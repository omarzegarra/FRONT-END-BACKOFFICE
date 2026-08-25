import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { MultiCompanyFormSchemaSab } from "../schemas/sab.schema";
import { MultiCompanyFormSchemaSaf } from "../schemas/saf.schema";

export const DEFAULT_VALUES_SAF = {
  hasVinculationWithCorilSaf: "",
  investmentHorizon: "",
  investmentPercentageOfNetWorth: "",
  knowledgeAboutStockMarket: "",
  investorExperienceLevel: "",
  liquidityImportance: "",
  riskTolerance: "",
  typeProduct: "",
  vinculationWithCorilSaf: "",
  promoter: "",
}

export const DEFAULT_VALUES_SAB = {
  hasVinculationWithCorilSab: "",
  operations: [],
  officer: "",
  riskProfile: "",
  vinculationWithCorilSab: "",
}

interface State {
  isCompleted: boolean;
  sab: MultiCompanyFormSchemaSab;
  saf: MultiCompanyFormSchemaSaf;
}

interface Actions {
  setValuesSAB: (data: MultiCompanyFormSchemaSab) => void;
  setValuesSAF: (data: MultiCompanyFormSchemaSaf) => void;
  setCompleted: (isCompleted: boolean) => void;
  reset: () => void;
}

const initialValues: State = {
  isCompleted: false,
  sab: DEFAULT_VALUES_SAB,
  saf: DEFAULT_VALUES_SAF,
};

export const useMultiCompanyInvestmentStore = create<State & Actions>()(
  persist(
    (set) => ({
      ...initialValues,

      setValuesSAB: (newData: MultiCompanyFormSchemaSab) => {
        set((state) => ({
          ...state,
          sab: newData,
        }));
      },

      setValuesSAF: (newData: MultiCompanyFormSchemaSaf) => {
        set((state) => ({
          ...state,
          saf: newData,
        }));
      },

      setCompleted: (isCompleted: boolean) => {
        set((state) => ({
          ...state,
          isCompleted,
        }));
      },

      reset: () => {
        set(() => ({ ...initialValues }));
      },
    }),
    {
      name: "multiple-company-data-storee",
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
);
