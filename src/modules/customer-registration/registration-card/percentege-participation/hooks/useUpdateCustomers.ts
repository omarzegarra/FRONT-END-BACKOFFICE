import { useMutation } from "@tanstack/react-query";
import { useRequerimentsGeneralData } from "../../natural-person/hooks/useRequerimentsGeneralData";
import {
  CustomerParticipant,
  PooledCustomers,
} from "../schema/pooled-customers.schema";
import { formatPersonalDataAdapter } from "../../natural-person/modules/holder-data/adapter/personal-data.adapter";
import {
  getNaturalPersonRegister,
  registerPersonalData,
  validatePooledCustomer,
  checkCorrectionsCustomer
} from "modules/customer-registration/services/natural-person.service";
import { toast } from "react-toastify";
import { ONBOARDING_NATURAL_PERSON_STEPS } from "modules/customer-registration/consts/onboarding-steps";
import { useGetPooledCustomer } from "modules/customer-registration/hooks/useGetPooledCustomer";
import { validatePooledCustomerAdapter } from "../adapter/validate-pooled-customer.adapter";
import { IValidatePooledCustomer } from "modules/customer-registration/interface/response/validate-pooled-customer.interface";
import { formatNaturalPerson } from "modules/customer-registration/adapter/natural-person.adapter";
import { useGetLastStepsPooled } from "./useGetLastStepsPooled";
import { useActionCardStore } from "modules/customer-registration/store/useActionCardStore";

export const useUpdateCustomers = () => {
  const { onGetPooledCustomer } = useGetPooledCustomer();

  const {
    clientCode,
    company,
    setClientCode,
    typeAccount,
    typeProduct,
    userCode,
    userName,
    setLoader,
    corilLinkage,
  } = useRequerimentsGeneralData();

  const { getLastStepsPooled } = useGetLastStepsPooled();

  const actionCard = useActionCardStore((state) => state.actionCard);

  const handleValidationSuccess = async (
    response: IValidatePooledCustomer,
    data: PooledCustomers
  ): Promise<string | null> => {
    const { customerCode, existsCompany, message } = response;

    if (existsCompany) throw Error(message);

    if (customerCode > 0) {
      const codeStr = customerCode.toString();
      setClientCode(codeStr);

      const responseValidated = await getNaturalPersonRegister({
        customerCode: codeStr,
        documentNumber: data.customerParticipants[0].documentNumber,
        documentType: data.customerParticipants[0].documentType,
      });

      const formatedResponseSteps = formatNaturalPerson(responseValidated.data);
      getLastStepsPooled(formatedResponseSteps);

      return codeStr;
    }

    return null;
  };

  const generatePersonalDataPayload = (
    customer: CustomerParticipant,
    mainDocument: string,
    clientCodeOverride?: string
  ) => {
    return formatPersonalDataAdapter({
      userCode: userCode,
      userName: userName,
      personalData: {
        docType: customer.documentType,
        docNumber: customer.documentNumber,
      },
      companyCode: company,
      typeAccount: typeAccount,
      pooledCustomer: customer,
      pooledCustomerDocument: mainDocument,
      typeProduct: typeProduct,
      corilLinkage: corilLinkage,
      clientCode: clientCodeOverride ? clientCodeOverride : clientCode,
    });
  };

  const registerPooledCustomer = async (data: PooledCustomers, validatedClientCode?: string | null) => {
    const { customerParticipants, customer: mainCustomerDocument } = data;
    const [mainParticipant, ...others] = customerParticipants;

    const finalClientCode = validatedClientCode ?? clientCode;

    const mainPayload = generatePersonalDataPayload(
      mainParticipant,
      mainCustomerDocument,
      finalClientCode
    );
    const responseMain = await registerPersonalData(mainPayload);
    const clientCodeStr = responseMain.data.codCliente.toString();
    setClientCode(clientCodeStr);

    const secondaryPayloads = others.map((customer) =>
      generatePersonalDataPayload(customer, mainCustomerDocument, clientCodeStr)
    );

    for (const payload of secondaryPayloads) {
      await registerPersonalData(payload);
    }
    await onGetPooledCustomer({
      customer: mainParticipant,
      path: ONBOARDING_NATURAL_PERSON_STEPS.PERSONAL_DATA.path,
    });
  };

  const { mutateAsync: onValidatePooledCustomers } = useMutation({
    mutationKey: ["validate-pooled-customer"],
    mutationFn: async (data: PooledCustomers) => {
      setLoader(true);
      let validatedClientCode = null;
      if (actionCard === "register") {
        const formatBody = validatePooledCustomerAdapter(
          data.customerParticipants,
          company,
          clientCode
        );
        const response = await validatePooledCustomer(formatBody);
        const formatResponse = {
          existsCompany: response.data.existeEmpresa,
          customerCode: response.data.codigoCliente,
          message: response.message,
        };
        validatedClientCode = await handleValidationSuccess(formatResponse, data);
      }

      if (actionCard === "update") {
          const formatBody = validatePooledCustomerAdapter(
            data.customerParticipants,
            company,
            clientCode
          );
          validatedClientCode = clientCode;
           const response = await checkCorrectionsCustomer(formatBody);
           console.log("Verificación realizada : "+response)
       }
   
      await registerPooledCustomer(data, validatedClientCode);
    },
    onSuccess: (response, data) => {},
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return {
    onValidatePooledCustomers,
  };
};
