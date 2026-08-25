import { useMutation } from "@tanstack/react-query";
import { PersonalDataSchema } from "../schema/personal-data.schema";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { getNaturalPersonRegister } from "modules/customer-registration/services/natural-person.service";
import { formatNaturalPerson } from "modules/customer-registration/adapter/natural-person.adapter";
import { useStoresNaturalSteps } from "modules/customer-registration/hooks/useStoresNaturalSteps";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { usePercentageParticipationStore } from "modules/customer-registration/registration-card/percentege-participation/store/usePercentageParticipation";
import { INaturalDataFormat } from "modules/customer-registration/interface/response/format-natural-data-response.interface";
import { useSteps } from "modules/customer-registration/hooks/useSteps";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useActionCardStore } from "modules/customer-registration/store/useActionCardStore";

export const useValidateNaturalCustomer = () => {
  const setLoader = useLoaderStore((state) => state.setLoader);

  const company = useCompanyStore((state) => state.company);
  const setCustomerCode = useClientRegisterStore(
    (state) => state.setInitialValues
  );

  const clientCode = useClientRegisterStore(
    (state) => state.clientCode
  )

  const pooledCustomers = usePercentageParticipationStore(
    (state) => state.initialValues.quantity
  );

  const action = useActionCardStore(state => state.actionCard);

  const { nextStep } = useSteps();

  const {
    setAditionalData,
    setBankData,
    setEmploymentData,
    setLinkageData,
    setSourceOfFoundsData,
    setProxyData,
    setInvestorProfile,

    setCompletedAditionalData,
    setCompletedBankData,
    setCompletedEmploymentData,
    setCompletedLinkageData,
    setCompletedSourceOfFoundsData,
    setCompletedProxyData,
    setCompletedInvestorProfile,
  } = useStoresNaturalSteps();

  const { mutateAsync: onValidateCustomer } = useMutation({
    mutationKey: ["validate-natural-customer"],
    mutationFn: async (customer: PersonalDataSchema) => {
      setLoader(true);
      if (+pooledCustomers > 1 || action === "update") return { skip: true };
      const response = await getNaturalPersonRegister({
        documentNumber: customer.docNumber,
        documentType: customer.docType,
        customerCode: clientCode
      });
      const data = formatNaturalPerson(response.data);
      return data;
    },
    onSuccess: (data) => {
      if ("skip" in data && data.skip) return;

      const {
        stepPersonalData,
        stepAditionalData,
        stepLinkageData,
        stepEmploymentData,
        stepBankData,
        stepInvestorProfile,
        stepSourceOfFunds,
        customerCode,
      } = data as INaturalDataFormat;

      setCustomerCode(customerCode);

      if (stepAditionalData.completed) {
        setAditionalData(stepAditionalData.additionalData);
        setCompletedAditionalData(stepAditionalData.completed);
      }

      setLinkageData(stepLinkageData.linkageData);
      setCompletedLinkageData(stepLinkageData.completed);
      setProxyData(stepLinkageData.proxyData);
      setEmploymentData(stepEmploymentData.employmentData);
      setCompletedEmploymentData(stepEmploymentData.completed);
      setBankData(stepBankData.bankData);
      setCompletedBankData(stepBankData.completed);
      setInvestorProfile(stepInvestorProfile.investorProfileData);
      setCompletedInvestorProfile(stepInvestorProfile.completed);
      setSourceOfFoundsData(stepSourceOfFunds.sourceOfFundsData);
      setCompletedSourceOfFoundsData(stepSourceOfFunds.completed);
    },
    onError: (error) => {},
    onSettled: (_, __, customer) => {
      setLoader(false);
      nextStep();
    },
  });

  return {
    onValidateCustomer,
  };
};