import { useEffect, useMemo } from "react";
import {
  JuridicalPersonStep,
  NaturalPersonStep,
  OptionsRegisterCustomer,
} from "../consts/enum";
import {
  ONBOARDING_JURIDICAL_PERSON_STEPS,
  ONBOARDING_NATURAL_PERSON_STEPS,
} from "../consts/onboarding-steps";
import { usePathname, useRouter } from "next/navigation";
import { useStoresNaturalSteps } from "./useStoresNaturalSteps";
import { useStoresJuridicalSteps } from "./useStoresJuridicalSteps";
import { useTypePersonStore } from "../registration-card/person-type/store/useTypePersonStore";
import {
  useValidationAuthorizedData,
  useValidationExtraCardData,
  useValidationMultipleCompany,
  useValidationInvestorProfile,
} from "modules/helper";
import { BASE_INTRANET } from "@global/constants/enums";
import { useGetPooledCustomer } from "./useGetPooledCustomer";

export const useSteps = () => {
  const router = useRouter();
  const pathname = usePathname();

  const typePerson = useTypePersonStore(
    (state) => state.initialValues.typePerson
  );

  const { onGetPooledCustomer } = useGetPooledCustomer();

  const {
    isCompletedGeneralData,
    isCompletedDocumentData,
    isCompletedAditionalData,
    isCompletedBankData,
    isCompletedWorkInfo,
    isCompletedVinculation,
    isCompletedSourceOfFunds,
    isCompletedAythorizedData,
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
    resetTypeProduct,
    resetNaturalInvestorProfile,
    resetCorilLinkage,
    currentPooledCustomer,
    pooledCustomers,
    setCurrentPooledCustomer,
    updateCustomersPooled,
    setGeneralDataPooledCustomer,
    resetExtraCard,
    resetCompaniesExtraCard,
    resetExtraCardData
  } = useStoresNaturalSteps();

  const {
    isCompletedGeneralDataJuridical,
    isCompletedAuthorizedData,
    isCompletedShareholder,
    isCompletedSourceOfFundsJuridical,
    isCompletedBeneficiaryData,
    isCompletedInvestmentData,
    isCompletedMultiCompany,

    resetGeneralDataJuridical,
    resetJuridicalAuthorized,
    resetMultiCompany,
    resetClientType,
    resetShareholder,
    resetBeneficiaryData,
    resetInvestmentData,
    resetMultiCompanyInvestment,
    resetSignature,
  } = useStoresJuridicalSteps();

  //validation temp
  const validationAuthorizedData = useValidationAuthorizedData();
  const validationInvestorProfile = useValidationInvestorProfile();
  const validationExtraCard = useValidationExtraCardData();
  const validationMultipleCompany = useValidationMultipleCompany();

  const validations = useMemo(
    () => ({
      useValidationAuthorizedData: () => validationAuthorizedData,
      useValidationInvestorProfile: () => validationInvestorProfile,
      useValidationExtraCardData: () => validationExtraCard,
      useValidationMultipleCompany: () => validationMultipleCompany,
    }),
    [
      validationAuthorizedData,
      validationInvestorProfile,
      validationExtraCard,
      validationMultipleCompany,
    ]
  );

  const storeMappingNaturalPerson = useMemo(
    () => ({
      [NaturalPersonStep.PERSONAL_DATA]: isCompletedGeneralData,
      [NaturalPersonStep.DOCUMENT_DATA]: isCompletedDocumentData,
      [NaturalPersonStep.ADDITIONAL_DATA]: isCompletedAditionalData,
      [NaturalPersonStep.VINCULATION_DATA]: isCompletedVinculation,
      [NaturalPersonStep.AUTHORIZED_DATA]: isCompletedAythorizedData,
      [NaturalPersonStep.WORK_INFO]: isCompletedWorkInfo,
      [NaturalPersonStep.BANK_DATA]: isCompletedBankData,
      [NaturalPersonStep.SOURCE_OF_FUNDS]: isCompletedSourceOfFunds,
    }),
    [
      isCompletedGeneralData,
      isCompletedDocumentData,
      isCompletedAditionalData,
      isCompletedVinculation,
      isCompletedAythorizedData,
      isCompletedWorkInfo,
      isCompletedBankData,
      isCompletedSourceOfFunds,
    ]
  );

  const storeMappingJuridicalPerson = useMemo(
    () => ({
      [JuridicalPersonStep.PERSONAL_DATA_JURIDICAL]:
        isCompletedGeneralDataJuridical,
      [JuridicalPersonStep.AUTHORIZED_DATA_JURIDICAL]:
        isCompletedAuthorizedData,
      [JuridicalPersonStep.REGISTER_SHAREHOLDER]:
        isCompletedShareholder,
      [JuridicalPersonStep.REGISTER_BENEFICIARY]: isCompletedBeneficiaryData,
      [JuridicalPersonStep.INVESTOR_PROFILE]: isCompletedInvestmentData,
      [JuridicalPersonStep.MULTIPLE_COMPANY]: isCompletedMultiCompany,
      [JuridicalPersonStep.ATTACHED_DOCUMENTS]: false,
    }),
    [
      isCompletedGeneralDataJuridical,
      isCompletedAuthorizedData,
      isCompletedSourceOfFundsJuridical,
      isCompletedBankData,
      isCompletedShareholder,
      isCompletedBeneficiaryData,
      isCompletedMultiCompany
    ]
  );

  const storesResetPooledCustomer = {
    [NaturalPersonStep.PERSONAL_DATA]: resetGeneralData,
    [NaturalPersonStep.DOCUMENT_DATA]: resetDocumentData,
    [NaturalPersonStep.ADDITIONAL_DATA]: resetAditionalData,
    [NaturalPersonStep.VINCULATION_DATA]: resetVinculation,
    [NaturalPersonStep.WORK_INFO]: resetWorkInfo,
  };

  const storeResetAll = {
    [NaturalPersonStep.BANK_DATA]: resetBankData,
    [NaturalPersonStep.INVESTOR_PROFILE]: resetNaturalInvestorProfile,
    [NaturalPersonStep.AUTHORIZED_DATA]: resetAuthorizedData,
    [NaturalPersonStep.SOURCE_OF_FUNDS]: resetSourceOfFunds,
    
    [JuridicalPersonStep.PERSONAL_DATA_JURIDICAL]: resetGeneralDataJuridical,
    [JuridicalPersonStep.AUTHORIZED_DATA_JURIDICAL]: resetJuridicalAuthorized,
    [JuridicalPersonStep.REGISTER_SHAREHOLDER]: resetShareholder,
    [JuridicalPersonStep.REGISTER_BENEFICIARY]: resetBeneficiaryData,
    [JuridicalPersonStep.INVESTOR_PROFILE]: resetInvestmentData,
    [JuridicalPersonStep.MULTIPLE_COMPANY]: resetMultiCompanyInvestment,
  };

  const resetInitialStores = {
    [OptionsRegisterCustomer.COMPANY_TYPE]: resetCompanyType,
    [OptionsRegisterCustomer.MULTIPLE_COMPANY]: resetMultiCompany,
    [OptionsRegisterCustomer.PERSON_TYPE]: resetPersonType,
    [OptionsRegisterCustomer.ACCOUNT_TYPE]: resetAcoountType,
    [OptionsRegisterCustomer.PERCENTAGE_PARTICIPATION]:
      resetPercentageParticipation,
    [OptionsRegisterCustomer.CLIENT_TYPE]: resetClientType,
    [OptionsRegisterCustomer.CUSTOMER_CODE]: resetCustomerRegisterCode,
    [OptionsRegisterCustomer.TYPE_PRODUCT]: resetTypeProduct,
    [OptionsRegisterCustomer.CORIL_LINKAGE]: resetCorilLinkage,
    [OptionsRegisterCustomer.EXTRA_CARD]: resetExtraCard,
    [OptionsRegisterCustomer.EXTRA_CARD_COMPANIES_LIST]: resetCompaniesExtraCard,
    [OptionsRegisterCustomer.EXTRA_CARD_DATA]: resetExtraCardData,
    [OptionsRegisterCustomer.SIGNATURE_JURIDICAL]: resetSignature,
  };

  const steps = useMemo(() => {
    const arraySteps = typePerson
      ? typePerson === "1"
        ? ONBOARDING_NATURAL_PERSON_STEPS
        : ONBOARDING_JURIDICAL_PERSON_STEPS
      : [];

    const result = Object.entries(arraySteps)
      .filter(([_, step]) => {
        if (step.shouldShow && validations.hasOwnProperty(step.shouldShow)) {
          return validations[step.shouldShow]();
        }
        return true;
      })
      .map(([key, step]) => ({
        stepName: key,
        ...step,
        isCompleted: storeMappingNaturalPerson[key] ?? false,
      }));

    return result;
  }, [
    typePerson,
    validations,
    storeMappingNaturalPerson,
    storeMappingJuridicalPerson,
  ]);

  const currentStep = useMemo(() => {
    return steps.find((step) => step.path === pathname)?.stepName;
  }, [pathname, steps]);

  const nextStep = async () => {
    if (!currentStep) return;
    const currentIndex = steps.findIndex(
      (step) => step.stepName === currentStep
    );
    const nextStep = steps[currentIndex + 1];

    if (!nextStep)
      return router.push(
        `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/listo/`
      );

    if (typePerson === "1") {
      const hasPooledCustomer =
        pooledCustomers?.customerParticipants.length > 0;

      if (hasPooledCustomer) {
        const isAuthorizedData = nextStep?.stepName === NaturalPersonStep.AUTHORIZED_DATA || nextStep?.stepName === NaturalPersonStep.BANK_DATA;
        const isLastCustomer =
          currentPooledCustomer.index === +pooledCustomers.quantity - 1;
        if (isAuthorizedData && !isLastCustomer) {
          updateCustomersPooled({
            ...currentPooledCustomer,
            isCompleted: true,
          });
          const whoIsNext = pooledCustomers.customerParticipants.find(
            (customer) =>
              customer.index !== currentPooledCustomer.index &&
              customer.index > currentPooledCustomer.index
          );
          if (whoIsNext) {
            resetPooledStores();
            await onGetPooledCustomer({
              customer: whoIsNext,
              path: ONBOARDING_NATURAL_PERSON_STEPS.PERSONAL_DATA.path,
            });
            return;
          }
        }
      }
    }

    router.push(nextStep.path);
  };

  const backStep = async () => {
    if (!currentStep) return;
    const currentIndex = steps.findIndex(
      (step) => step.stepName === currentStep
    );

    const backStep = steps[currentIndex - 1];

    if (!backStep) {
      if (pooledCustomers?.customerParticipants?.length > 1) {
        const currentStep = pooledCustomers.customerParticipants.findIndex(
          (customer) =>
            customer.documentNumber === currentPooledCustomer.documentNumber
        );
        if (currentStep <= 0) {
          return router.push(
            `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/tipo-persona/porcentaje-participacion/`
          );
        } else {
          const previousCustomer =
            pooledCustomers.customerParticipants[currentStep - 1];
          onGetPooledCustomer({
            customer: previousCustomer,
            path: ONBOARDING_NATURAL_PERSON_STEPS.WORK_INFO.path,
          });
          return;
        }
      } else {
        return router.push(
          `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/tipo-persona/`
        );
      }
    } else {
      return router.push(backStep.path);
    }
  };

  useEffect(() => {
    if(!steps.length) return;

    const currentIndex = steps.findIndex(
      (step) => step.path === pathname
    );
    
    const nextStep = steps[currentIndex + 1];

    if(nextStep) {
      router.prefetch(nextStep.path);
    }

  }, [steps, pathname]);

  const resetStore = (stores: (() => void)[]) => {
    stores.forEach((store) => {
      try {
        store();
      } catch (error) {
        console.error(`Error al resetear store:`, error);
      }
    });
  };

  const resetPooledStores = () => {
    const stores = Object.values(storesResetPooledCustomer);
    resetStore(stores);
  };

  const resetAllStores = () => {
    const stores = Object.values(storeResetAll);
    resetPooledStores();
    resetStore(stores);
  };

  const resetAllInitialStores = () => {
    const stores = Object.values(resetInitialStores);
    resetStore(stores);
    resetAllStores();
  };

  return {
    nextStep,
    resetAllStores,
    resetAllInitialStores,
    backStep,
  };
};
