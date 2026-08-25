import { useCompanyStore } from "../registration-card/company-type/store/useCompanyStore";
import { useBankDataStore } from "../registration-card/natural-person/modules/banking-data/store/useBankDataStore";
import { useEmploymentDataStore } from "../registration-card/natural-person/modules/employment-data/store/useEmploymentDataStore";
import { useExtraCardStore } from "../registration-card/natural-person/modules/extra-card-data/store/useExtraCardStore";
import { useAditionalDataPersonStore } from "../registration-card/natural-person/modules/holder-data/store/useAditionalDataPersonStore";
import { useGeneralDataPersonStore } from "../registration-card/natural-person/modules/holder-data/store/useGeneralDataPersonStore";
import { useIdentityDocumentStore } from "../registration-card/natural-person/modules/identity-document/store/useIdentityDocumentStore";
import { useNaturalInvestorProfileStore } from "../registration-card/natural-person/modules/investor-profile/store/useNaturalInvestorProfileStore";
import { useLinkageDataStore } from "../registration-card/natural-person/modules/linkage-data/store/useLinkageDataStore";
import { useProxyDataNaturalStore } from "../registration-card/natural-person/modules/proxy-data-natural/store/useProxyDataNaturalStore";
import { useExtraCardDataStore } from "../registration-card/natural-person/modules/statement-source-funds/store/useExtraCardDataStore";
import { useStatementSourceFundsStore } from "../registration-card/natural-person/modules/statement-source-funds/store/useStatementSourceFundsStore";
import { usePercentageParticipationStore } from "../registration-card/percentege-participation/store/usePercentageParticipation";
import { useCoriliLinkageAccountStore } from "../registration-card/person-type/store/useCoriliLinkageAccount";
import { useTypeAccountStore } from "../registration-card/person-type/store/useTypeAccountStore";
import { useTypePersonStore } from "../registration-card/person-type/store/useTypePersonStore";
import { useTypeProductStore } from "../registration-card/product-type/store/useTypeProductStore";
import { useClientRegisterStore } from "../store/useClientRegisterStore";
import { useInitialCompaniesStore } from "../store/useInitialCompaniesStore";

export const useStoresNaturalSteps = () => {
  //natural person stores

  const isCompletedGeneralData = useGeneralDataPersonStore(
    (state) => state.isCompleted
  );
  const isCompletedDocumentData = useIdentityDocumentStore(
    (state) => state.isCompleted
  );
  const isCompletedAditionalData = useAditionalDataPersonStore(
    (state) => state.isCompleted
  );
  const isCompletedBankData = useBankDataStore((state) => state.isCompleted);
  const isCompletedWorkInfo = useEmploymentDataStore(
    (state) => state.isCompleted
  );
  const isCompletedVinculation = useLinkageDataStore(
    (state) => state.isCompleted
  );
  const isCompletedSourceOfFunds = useStatementSourceFundsStore(
    (state) => state.isCompleted
  );
  const isCompletedAythorizedData = useProxyDataNaturalStore(
    (state) => state.isCompleted
  );
  const isCompletedInvestorProfile = useNaturalInvestorProfileStore(
    (state) => state.isCompleted
  );

  //reset stores
  const resetGeneralData = useGeneralDataPersonStore((state) => state.reset);
  const resetDocumentData = useIdentityDocumentStore((state) => state.reset);
  const resetAditionalData = useAditionalDataPersonStore(
    (state) => state.reset
  );
  const resetCorilLinkage = useCoriliLinkageAccountStore(
    (state) => state.reset
  );
  const resetBankData = useBankDataStore((state) => state.reset);
  const resetWorkInfo = useEmploymentDataStore((state) => state.reset);
  const resetVinculation = useLinkageDataStore((state) => state.reset);
  const resetAuthorizedData = useProxyDataNaturalStore((state) => state.reset);
  const resetSourceOfFunds = useStatementSourceFundsStore(
    (state) => state.reset
  );
  const resetCompanyType = useCompanyStore((state) => state.reset);
  const resetPersonType = useTypePersonStore((state) => state.reset);
  const resetAcoountType = useTypeAccountStore((state) => state.reset);
  const resetPercentageParticipation = usePercentageParticipationStore(
    (state) => state.reset
  );
  const resetCustomerRegisterCode = useClientRegisterStore(
    (state) => state.reset
  );
  const resetNaturalInvestorProfile = useNaturalInvestorProfileStore(
    (state) => state.reset
  );

  const resetTypeProduct = useTypeProductStore((state) => state.reset);
  const resetExtraCard = useExtraCardStore(state => state.reset);
  const resetCompaniesExtraCard = useInitialCompaniesStore((state) => state.clearCompanies)
  const resetExtraCardData = useExtraCardDataStore((state) => state.reset);

  //pooled customer stores
  const currentPooledCustomer = usePercentageParticipationStore(
    (state) => state.currentParticipant
  );
  const pooledCustomers = usePercentageParticipationStore(
    (state) => state.initialValues
  );
  const setCurrentPooledCustomer = usePercentageParticipationStore(
    (state) => state.setCurrentParticipant
  );
  const updateCustomersPooled = usePercentageParticipationStore(
    (state) => state.updateCustomersPooled
  );

  //general data pooledCustomer
  const setGeneralDataPooledCustomer = useGeneralDataPersonStore(
    (state) => state.setInitialValues
  );
  const setAditionalData = useAditionalDataPersonStore(
    (state) => state.setInitialValues
  );
  const setBankData = useBankDataStore((state) => state.setInitialValues);
  const setEmploymentData = useEmploymentDataStore(
    (state) => state.setInitialValues
  );
  const setLinkageData = useLinkageDataStore((state) => state.setInitialValues);
  const setSourceOfFoundsData = useStatementSourceFundsStore(
    (state) => state.setInitialValues
  );
  const setProxyData = useProxyDataNaturalStore(
    (state) => state.setInitialValues
  );
  const setInvestorProfile = useNaturalInvestorProfileStore(
    (state) => state.setInitialValues
  );

  //SetIsCompleted
  const setCompletedGeneralData = useGeneralDataPersonStore(
    (state) => state.setIsCompleted
  );
  const serCompletedDocument = useIdentityDocumentStore(
    (state) => state.setIsCompleted
  );
  const setCompletedAditionalData = useAditionalDataPersonStore(
    (state) => state.setIsCompleted
  );
  const setCompletedBankData = useBankDataStore(
    (state) => state.setIsCompleted
  );
  const setCompletedEmploymentData = useEmploymentDataStore(
    (state) => state.setIsCompleted
  );
  const setCompletedLinkageData = useLinkageDataStore(
    (state) => state.setIsCompleted
  );
  const setCompletedSourceOfFoundsData = useStatementSourceFundsStore(
    (state) => state.setIsCompleted
  );
  const setCompletedProxyData = useProxyDataNaturalStore(
    (state) => state.setIsCompleted
  );

  const setCompletedInvestorProfile = useNaturalInvestorProfileStore(
    (state) => state.setIsCompleted
  );

  return {
    isCompletedGeneralData,
    isCompletedDocumentData,
    isCompletedAditionalData,
    isCompletedBankData,
    isCompletedWorkInfo,
    isCompletedVinculation,
    isCompletedSourceOfFunds,
    isCompletedAythorizedData,
    isCompletedInvestorProfile,

    resetGeneralData,
    resetDocumentData,
    resetAditionalData,
    resetBankData,
    resetWorkInfo,
    resetVinculation,
    resetAuthorizedData,
    resetSourceOfFunds,
    resetCompanyType,
    resetPersonType,
    resetAcoountType,
    resetPercentageParticipation,
    resetCustomerRegisterCode,
    currentPooledCustomer,
    pooledCustomers,
    setCurrentPooledCustomer,
    updateCustomersPooled,
    resetTypeProduct,
    resetNaturalInvestorProfile,
    resetCorilLinkage,
    resetExtraCard,
    resetCompaniesExtraCard,
    resetExtraCardData,

    setGeneralDataPooledCustomer,
    setAditionalData,
    setBankData,
    setEmploymentData,
    setLinkageData,
    setSourceOfFoundsData,
    setProxyData,
    setInvestorProfile,

    setCompletedGeneralData,
    setCompletedAditionalData,
    setCompletedBankData,
    setCompletedEmploymentData,
    setCompletedLinkageData,
    setCompletedSourceOfFoundsData,
    setCompletedProxyData,
    serCompletedDocument,
    setCompletedInvestorProfile,
  };
};
