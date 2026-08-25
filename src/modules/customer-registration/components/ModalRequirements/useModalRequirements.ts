import { queryClient } from "@global/providers";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useConsultCard } from "modules/customer-registration/provider/ConsultCardProvider";
import { postRequirementCustomer } from "modules/customer-registration/services/services-customer-card.service";
import { useConsultCardStore } from "modules/customer-registration/modules/consult-card/store/useConsultCardStore";
import { formatCustomerInfo } from "modules/customer-registration/modules/consult-card/adapter/format-customer-info.adapter";
import { formatLisrCustomerRequieremnt } from "modules/customer-registration/modules/consult-card/adapter/format-list-customer-req.adapter";
import {
  getCustomerByCode,
  postLookPrecedent,
} from "modules/customer-registration/modules/consult-card/services/consult-card.service";
import { getExceptionCustomer } from "./service/requirement.service";
import { IExceptionCustomerResponse } from "./interface/exception-customer.interface";

export const useModalRequirements = () => {
  const { customer } = useConsultCard();

  const bodyCustomerStore = useConsultCardStore((state) => state.bodyRequest);

  const { codEmpresa } = bodyCustomerStore;

  const setLoader = useLoaderStore((state) => state.setLoader);

  const { data: dataCustomer, isFetching: isFetchingCustomer } = useQuery({
    queryKey: ["customerInfo", customer.accountCode],
    queryFn: async () => {
      const response = await getCustomerByCode(
        codEmpresa,
        customer.accountCode
      );
      let exceptionResponse: IExceptionCustomerResponse | null;
      if(customer.hasException !== "N") {
        const exceptionCustomer = await getExceptionCustomer(String(customer.accountCode), customer.company)
        exceptionResponse = exceptionCustomer.data;
      }
      const data = formatCustomerInfo(response.data, exceptionResponse);
      return data;
    },
    initialData: {
      documentType: "",
      documentNumber: "",
      customerCodeType: 0,
      customerType: "",
      customerName: "",
      customerLastName: "",
      dateRegistered: "",
      email: "",
      statusCode: "",
      statusDescription: "",
      customerCtaType: "",
      existResult: false,
      activeForMonth: false,
      typeProduct: "",
      fullName: "",
      exception: {
        exceptionDescription: "",
        nameFile: "",
        urlFile: "",
      }
    },
  });

  const { data: listRequirements, isFetching: isPendingRequirements } =
    useQuery({
      queryKey: ["customer-requirements-list", customer.accountCode],
      queryFn: async () => {
        const response = await postRequirementCustomer({
          codEmpresa: customer.company,
          codCliente: customer.accountCode.toString(),
          tipoCliente: customer.customerType.toString(),
        });
        const data = formatLisrCustomerRequieremnt(response.data);
        return data;
      },
      initialData: {
        percentage: 0,
        list: [],
        generalStatus: false,
        groupedList: [],
      },
    });

  const { mutateAsync: onPrecedentCustomer } = useMutation({
    mutationKey: ["customer-precedent"],
    mutationFn: async () => {
      setLoader(true);
      await postLookPrecedent({
        customerCode: customer.customerCode,
        company: codEmpresa.toString(),
        documentNumber: customer.documentNumber,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["customerInfo"],
      });
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return {
    dataCustomer,
    isFetchingCustomer,
    onPrecedentCustomer,
    listRequirements,
    isPendingRequirements,
  };
};
