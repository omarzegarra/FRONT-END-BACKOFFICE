import { useTypeClientStore } from "../registration-card/client-type/store/useTypeClientStore";
import { useBeneficiaryDataStore } from "../registration-card/juridical-person/modules/beneficiary-data-juridical/store/useBeneficiaryDataStore";
import { useSignatureStore } from "../registration-card/juridical-person/modules/documents-juridica/store/useSignatureStore";
import { useGeneralDataJuridicalStore } from "../registration-card/juridical-person/modules/general-data-juridical/store/useGeneralDataJuridicalStore";
import { useInvestmentDataStore } from "../registration-card/juridical-person/modules/investment-data-juridical/store/useInvestmentDataStore";
import { useMultiCompanyStore } from "../registration-card/juridical-person/modules/investment-data-juridical/store/useMultiCompanyStore";
import { useMultiCompanyInvestmentStore } from "../registration-card/juridical-person/modules/multi-company/store/useMultiCompanyInvestmentStore";
import { useProxyDataJuridicalStore } from "../registration-card/juridical-person/modules/proxy-data-juridical/store/useProxyDataJuridicalStore";
import { useShareholderData } from "../registration-card/juridical-person/modules/shareholder-data/store/useShareholderData";

export const useStoresJuridicalSteps = () => {
  const isCompletedGeneralDataJuridical = useGeneralDataJuridicalStore(
    (state) => state.isCompleted,
  );
  const isCompletedAuthorizedData = useProxyDataJuridicalStore(
    (state) => state.isCompleted,
  );

  const isCompletedSourceOfFundsJuridical = useInvestmentDataStore(
    (state) => state.isCompleted,
  );

  const isCompletedTypeClient = useTypeClientStore(
    (state) => state.isCompleted,
  );

  const isCompletedShareholder = useShareholderData(
    (state) => state.isCompleted,
  );

  const isCompletedBeneficiaryData = useBeneficiaryDataStore(
    (state) => state.isCompleted,
  );

  const isCompletedInvestmentData = useInvestmentDataStore(
    (state) => state.isCompleted,
  );

  const isCompletedMultiCompany = useMultiCompanyInvestmentStore(
    (state) => state.isCompleted,
  )
  //Setters completed

  const setCompletedGeneralDataJuridical = useGeneralDataJuridicalStore(
    (state) => state.setIsCompleted,
  );
  const setCompletedTypeClient = useTypeClientStore(
    (state) => state.setIsCompleted,
  );

  const setCompletedProxyDataJuridical = useProxyDataJuridicalStore(
    (state) => state.setIsCompleted,
  );

  const setCompletedSourceOfFundsJuridical = useInvestmentDataStore(
    (state) => state.setCompleted,
  );

  const setCompletedShareholder = useShareholderData(
    (state) => state.setIsCompleted,
  );

  const setCompletedBeneficiaryData = useBeneficiaryDataStore(
    (state) => state.setIsCompleted,
  );

  const setCompletedInvestmentData = useInvestmentDataStore(
    (state) => state.setCompleted,
  );

  const setCompletedMultiCompany = useMultiCompanyInvestmentStore(
    (state) => state.setCompleted,
  );

  //Resetters

  const resetGeneralDataJuridical = useGeneralDataJuridicalStore(
    (state) => state.reset,
  );
  const resetAuthorizedData = useProxyDataJuridicalStore(
    (state) => state.reset,
  );

  const resetSourceOfFundsJuridical = useInvestmentDataStore(
    (state) => state.reset,
  );

  const resetMultiCompany = useMultiCompanyStore((state) => state.reset);

  const resetClientType = useTypeClientStore((state) => state.reset);

  const resetShareholder = useShareholderData((state) => state.reset);

  const resetBeneficiaryData = useBeneficiaryDataStore((state) => state.reset);

  const resetInvestmentData = useInvestmentDataStore((state) => state.reset);

  const resetMultiCompanyInvestment = useMultiCompanyInvestmentStore((state) => state.reset);

  const resetSignature = useSignatureStore((state) => state.reset);

  //Setters

  const setGeneralDataJuridical = useGeneralDataJuridicalStore(
    (state) => state.setInitialValues,
  );

  const setMultipleCompany = useMultiCompanyStore((state) => state.setValues);

  const setProxyDataJuridical = useProxyDataJuridicalStore(
    (state) => state.setInitialValues,
  );

  const setSourceOfFundsJuridical = useInvestmentDataStore(
    (state) => state.setValues,
  );

  const setTypeClient = useTypeClientStore((state) => state.setInitialState);

  const setShareholderNaturalData = useShareholderData(
    (state) => state.setInitialValuesNatural,
  );
  const setShareholderJuridicalData = useShareholderData(
    (state) => state.setInitialValuesJuridical,
  );

  const setBeneficiaryData = useBeneficiaryDataStore(
    (state) => state.setInitialValues,
  );

  const setInvestmentData = useInvestmentDataStore(
    (state) => state.setValues,
  );

  const setMultiCompanySABInvestmentData = useMultiCompanyInvestmentStore(
    (state) => state.setValuesSAB,
  )
  const setMultiCompanySAFInvestmentData = useMultiCompanyInvestmentStore(
    (state) => state.setValuesSAF,
  )

  const setSignature = useSignatureStore((state) => state.setValues);

  return {
    isCompletedGeneralDataJuridical,
    isCompletedAuthorizedData,
    isCompletedSourceOfFundsJuridical,
    isCompletedTypeClient,
    isCompletedShareholder,
    isCompletedBeneficiaryData,
    isCompletedInvestmentData,
    isCompletedMultiCompany,

    resetGeneralDataJuridical,
    resetJuridicalAuthorized: resetAuthorizedData,
    resetSourceOfFundsJuridical,
    resetClientType,
    resetMultiCompany,
    resetShareholder,
    resetBeneficiaryData,
    resetInvestmentData,
    resetMultiCompanyInvestment,
    resetSignature,
    setGeneralDataJuridical,
    setProxyDataJuridical,
    setShareholderNaturalData,
    setShareholderJuridicalData,
    setSourceOfFundsJuridical,
    setTypeClient,
    setBeneficiaryData,
    setInvestmentData,
    setMultiCompanySABInvestmentData,
    setMultiCompanySAFInvestmentData,
    setSignature,
    setCompletedGeneralDataJuridical,
    setCompletedProxyDataJuridical,
    setCompletedSourceOfFundsJuridical,
    setCompletedTypeClient,
    setMultipleCompany,
    setCompletedShareholder,
    setCompletedBeneficiaryData,
    setCompletedInvestmentData,
    setCompletedMultiCompany,
  };
};
