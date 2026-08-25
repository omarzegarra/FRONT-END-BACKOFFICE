import { useMutation } from "@tanstack/react-query";
import { useStoresNaturalSteps } from "./useStoresNaturalSteps";
import { getNaturalPersonData } from "../services/natural-person.service";
import { formatNaturalPerson } from "../adapter/natural-person.adapter";
import { ONBOARDING_NATURAL_PERSON_STEPS } from "../consts/onboarding-steps";
import { useRouter } from "next/navigation";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { usePreviusStepsRegister } from "./usePreviusStepsRegister";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import {
  IFirstStepsNaturalPerson,
  INaturalDataFormat,
} from "../interface/response/format-natural-data-response.interface";
import { ICustomerDataConsultCard } from "../modules/consult-card/interface/customer-data.interface";
import { CompanyType } from "@global/constants/enums";
import { RoutesRegisterCustomer } from "../consts/enum";

export const useGetNaturalPerson = () => {
  const router = useRouter();
  const setLoader = useLoaderStore((state) => state.setLoader);
  const previousSteps = usePreviusStepsRegister();
  const naturalSteps = useStoresNaturalSteps();

  const userCode = useAuthStore((state) => state.code);

  const arrayStepsNaturalPerson = Object.entries(
    ONBOARDING_NATURAL_PERSON_STEPS
  ).map(([key, value], index) => ({
    id: index + 1,
    path: value.path,
  }));

  const fillNaturalStepsData = (data: IFirstStepsNaturalPerson) => {
    naturalSteps.setCompletedGeneralData(data.stepPersonalData.completed);
    naturalSteps.setGeneralDataPooledCustomer(
      data.stepPersonalData.personalData
    );

    naturalSteps.setCompletedAditionalData(data.stepAditionalData.completed);
    naturalSteps.setAditionalData(data.stepAditionalData.additionalData);

    naturalSteps.setCompletedEmploymentData(data.stepEmploymentData.completed);
    naturalSteps.setEmploymentData(data.stepEmploymentData.employmentData);

    naturalSteps.setCompletedLinkageData(data.stepLinkageData.completed);
    naturalSteps.setLinkageData(data.stepLinkageData.linkageData);
    // naturalSteps.setProxyData(data.stepLinkageData.proxyData);
  };

  const fillCommonNaturalStepsData = (data: INaturalDataFormat) => {
    previousSteps.setCompany({
      company: data.company,
      isCompleted: true,
    });
    previousSteps.setCustomerCode(data.customerCode);

    previousSteps.setTypeProduct({
      typeProduct: data.typeProductSchema.typeProduct,
    });
    data.typeProductSchema.typeProduct
      ? previousSteps.setCompletedTypeProduct(true)
      : previousSteps.setCompletedTypeProduct(false);

    previousSteps.setTypeAccount({
      typeAccount: data.typeAccountData.typeAccount,
      typeOption: data.typeAccountData.typeOption,
    });
    previousSteps.setCompletedTypeAccount(true);

    previousSteps.setTypePerson({
      typePerson: "1",
    });
    previousSteps.setCompletedTypePerson(true);

    previousSteps.setCorilLinkage({
      hasVinculationCoril: data.corilLinkage.hasVinculationCoril,
      policyTerms: data.corilLinkage.policyTerms,
      vinculationCoril: data.corilLinkage.vinculationCoril,
      policyProtection: data.corilLinkage.policyProtection,
      addons: data.corilLinkage.addons,
      officer: data.corilLinkage.officer,
    });
    previousSteps.setCompletedCorilLinkage(true);
    naturalSteps.setProxyData(data.stepLinkageData.proxyData);
    naturalSteps.setCompletedBankData(data.stepBankData.completed);
    naturalSteps.setBankData(data.stepBankData.bankData);

    naturalSteps.setInvestorProfile(
      data.stepInvestorProfile.investorProfileData
    );
    naturalSteps.setCompletedInvestorProfile(
      data.stepInvestorProfile.completed
    );

    naturalSteps.setCompletedSourceOfFoundsData(
      data.stepSourceOfFunds.completed
    );
    naturalSteps.setSourceOfFoundsData(
      data.stepSourceOfFunds.sourceOfFundsData
    );
  };

  const handlePooledCustomer = (data: INaturalDataFormat) => {
    const {
      pooledCustomers,
      numberPooled,
      isPooled,
      generalCompleted,
      stepPersonalData,
    } = data;
    const currentParticipant = pooledCustomers.find(
      (customer) => !customer.generalCompleted
    );
    const currentIndex = currentParticipant
      ? pooledCustomers.findIndex(
          (customer) =>
            customer.stepPersonalData.personalData.docNumber ===
            currentParticipant.stepPersonalData.personalData.docNumber
        )
      : generalCompleted
      ? 0
      : numberPooled - 1;
    const participant = pooledCustomers[currentIndex];

    previousSteps.setCurrentParticipant({
      documentType: participant.stepPersonalData.personalData.docType,
      documentNumber: participant.stepPersonalData.personalData.docNumber,
      customer: participant.stepPersonalData.fullName,
      percentage: participant.stepPersonalData.percentage,
      isCompleted: participant.generalCompleted,
      index: currentIndex,
    });

    previousSteps.setPercentageParticipants({
      customer: stepPersonalData.personalData.docNumber,
      quantity: numberPooled.toString(),
      customerParticipants: pooledCustomers.map(
        ({ generalCompleted, stepPersonalData }, index) => ({
          documentType: stepPersonalData.personalData.docType,
          documentNumber: stepPersonalData.personalData.docNumber,
          customer: stepPersonalData.fullName,
          percentage: stepPersonalData.percentage,
          isCompleted: generalCompleted,
          index,
        })
      ),
    });

    previousSteps.setCompletedPercentageParticipants(generalCompleted);

    fillNaturalStepsData(participant);
  };

  const redirectToStep = (data: INaturalDataFormat) => {
    const {
      isPooled,
      pooledCustomers,
      generalStep,
      generalCompleted,
      company,
    } = data;

    let stepFind = arrayStepsNaturalPerson.find(
      (item) => item.id === generalStep
    );

    if (isPooled) {
      const currentParticipant =
        pooledCustomers &&
        pooledCustomers.find((customer) => !customer.generalCompleted);

      const allCustomersIsCompleted = pooledCustomers.every(
        (customer) => customer.generalCompleted
      );

      if (allCustomersIsCompleted) {
        if (company === CompanyType.SAF) {
          router.push(RoutesRegisterCustomer.TYPE_PRODUCT_PAGE);
        } else {
          router.push(RoutesRegisterCustomer.TYPE_PERSON_PAGE);
        }
        return;
      } else {
        stepFind = arrayStepsNaturalPerson.find(
          (item) => item.id === currentParticipant.generalStep
        );

        router.push(stepFind.path);
        return;
      }
    } else {
      if (generalCompleted) {
        if (company === CompanyType.SAF) {
          router.push(RoutesRegisterCustomer.TYPE_PRODUCT_PAGE);
        } else {
          router.push(RoutesRegisterCustomer.TYPE_PERSON_PAGE);
        }
      } else {
        router.push(stepFind.path);
      }
    }
  };

  const { mutateAsync: onGetNaturalPerson } = useMutation({
    mutationKey: ["getNaturalPerson"],
    mutationFn: async (customer: ICustomerDataConsultCard) => {
      setLoader(true);
      const response = await getNaturalPersonData({
        customerCode: customer.accountCode.toString(),
        documentNumber: customer.documentNumber,
        documentType: customer.documentType.toString(),
        company: customer.company,
        usuario: userCode
      });
      naturalSteps.resetAuthorizedData();
      const formattedResponse = formatNaturalPerson(response.data);

      const { pooledCustomers, numberPooled, isPooled } = formattedResponse;
      pooledCustomers && numberPooled > 0 && isPooled
        ? handlePooledCustomer(formattedResponse)
        : fillNaturalStepsData(formattedResponse);

      fillCommonNaturalStepsData(formattedResponse);
      return formattedResponse;
    },
    onSuccess: (data) => {
      redirectToStep(data);
    },
    onError: (error) => {
      toast.error(error.message || "Error al obtener los datos del cliente");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return {
    onGetNaturalPerson,
  };
};
