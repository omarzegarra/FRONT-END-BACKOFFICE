import { useMutation } from "@tanstack/react-query";
import {
  registerHomeAddress,
  registerPersonalData,
} from "modules/customer-registration/services/natural-person.service";
import { toast } from "react-toastify";
import { formatPersonalDataAdapter } from "../modules/holder-data/adapter/personal-data.adapter";
import { PersonalDataSchema } from "../modules/holder-data/schema/personal-data.schema";
import { useRequerimentsGeneralData } from "./useRequerimentsGeneralData";
import { useGeneralDataPersonStore } from "../modules/holder-data/store/useGeneralDataPersonStore";
import { formatAddressDataAdapter } from "../modules/address-data/adapter/address-data";
import { useValidateNaturalCustomer } from "../modules/holder-data/hooks/useValidateNaturalCustomer";

export const useBasicData = () => {
  const setInitialValues = useGeneralDataPersonStore(
    (state) => state.setInitialValues
  );
  const setIsCompleted = useGeneralDataPersonStore(
    (state) => state.setIsCompleted
  );

  const { onValidateCustomer } = useValidateNaturalCustomer();

  const {
    clientCode,
    company,
    mainCustomerPooled,
    pooledCustomer,
    setClientCode,
    typeAccount,
    typeProduct,
    userCode,
    userName,
    setLoader,
    corilLinkage,
    actionCard
  } = useRequerimentsGeneralData();

  const { mutateAsync } = useMutation({
    mutationKey: ["register-personal-data"],
    mutationFn: async (personalData: PersonalDataSchema) => {
      setLoader(true);
      const body = formatPersonalDataAdapter({
        userCode: userCode,
        userName: userName,
        personalData: personalData,
        companyCode: company,
        typeAccount: typeAccount,
        pooledCustomer: pooledCustomer,
        pooledCustomerDocument: mainCustomerPooled,
        clientCode: clientCode,
        typeProduct: typeProduct,
        corilLinkage: corilLinkage,
      });
      const responseBasicData = await registerPersonalData(body);
      setClientCode(responseBasicData.data.codCliente.toString());
      const bodyAddress = formatAddressDataAdapter({
        customer: personalData,
        customerCode: responseBasicData.data.codCliente.toString(),
        company,
        actionCard,
        userName : userName
      });
      await registerHomeAddress(bodyAddress);
      setInitialValues(personalData);
      setIsCompleted(true);
    },
    onSuccess: async (_, personalData) => {
      try {
        await onValidateCustomer(personalData);
      } catch (error) {
        console.error("Error setting initial values:", error);
      }
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return {
    mutateAsync,
  };
};
