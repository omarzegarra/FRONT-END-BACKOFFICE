import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { getPooledCustomer } from "../services/natural-person.service";
import { formatFirstStepsNaturalPerson } from "../adapter/natural-person.adapter";
import { CustomerParticipant } from "../registration-card/percentege-participation/schema/pooled-customers.schema";
import { useStoresNaturalSteps } from "./useStoresNaturalSteps";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { usePercentageParticipationStore } from "../registration-card/percentege-participation/store/usePercentageParticipation";
import { useClientRegisterStore } from "../store/useClientRegisterStore";
import { useCompanyStore } from "../registration-card/company-type/store/useCompanyStore";

interface IOnGetPooledCustomer {
  customer: CustomerParticipant;
  path: string;
}

export const useGetPooledCustomer = () => {
  const setLoader = useLoaderStore((state) => state.setLoader);

  const setCurrentPooledCustomer = usePercentageParticipationStore(
    (state) => state.setCurrentParticipant
  );
  const company = useCompanyStore((state) => state.company);
  const customerCode = useClientRegisterStore((state) => state.clientCode);

  const router = useRouter();

  const {
    setGeneralDataPooledCustomer: setGeneralData,
    setAditionalData,
    setEmploymentData,
    setLinkageData,
    setProxyData,

    setCompletedGeneralData,
    setCompletedAditionalData,
    setCompletedEmploymentData,
    setCompletedLinkageData,
    setCompletedProxyData,
  } = useStoresNaturalSteps();

  const { mutateAsync: onGetPooledCustomer } = useMutation({
    mutationKey: ["pooled-customer-step"],
    mutationFn: async ({ customer, path }: IOnGetPooledCustomer) => {
      setLoader(true);
      const response = await getPooledCustomer({
        documentNumber: customer.documentNumber,
        typeDocument: customer.documentType,
        company,
        customerCode: customerCode
      });
      const formattedData = formatFirstStepsNaturalPerson(response.data);
      return formattedData;
    },
    onSuccess: (data) => {
      const {
        stepPersonalData,
        stepAditionalData,
        stepLinkageData,
        stepEmploymentData,
      } = data;
      setGeneralData(stepPersonalData.personalData);
      setCompletedGeneralData(stepPersonalData.completed);
      setAditionalData(stepAditionalData.additionalData);
      setCompletedAditionalData(stepAditionalData.completed);
      setLinkageData(stepLinkageData.linkageData);
      setCompletedLinkageData(stepLinkageData.completed);
      // setProxyData(stepLinkageData.proxyData);
      setEmploymentData(stepEmploymentData.employmentData);
      setCompletedEmploymentData(stepEmploymentData.completed);
    },
    onError: (error) => {
      toast.error(error.message ?? "Error al obtener los datos del cliente");
    },
    onSettled: (_, __, { customer, path }) => {
      setLoader(false);
      setCurrentPooledCustomer(customer);
      router.push(path);
    },
  });

  return {
    onGetPooledCustomer,
  };
};
