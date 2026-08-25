import { useQuery } from "@tanstack/react-query";
import { useConsultCard } from "modules/customer-registration/provider/ConsultCardProvider";
import { getCustomerByCode } from "modules/customer-registration/modules/consult-card/services/consult-card.service";
import { useConsultCardStore } from "modules/customer-registration/modules/consult-card/store/useConsultCardStore";
import { formatCustomerInfo } from "modules/customer-registration/modules/consult-card/adapter/format-customer-info.adapter";
import { useModal } from "@global/hooks/useModal";

export const useCustomerInformation = () => {
  const bodyCustomerStore = useConsultCardStore((state) => state.bodyRequest);

  const { customer } = useConsultCard();

  const { codEmpresa } = bodyCustomerStore;

  const { data, isFetching } = useQuery({
    queryKey: ["customerInfo", { customer }],
    queryFn: async () => {
      const response = await getCustomerByCode(
        codEmpresa,
        customer.accountCode
      );
      const data = formatCustomerInfo(response.data, null);
      return data;
    },
  });

  const logsModalMethods = useModal();

  return {
    customerData: data,
    isFetchingCustoomerData: isFetching,
    logsModalMethods,
  };
};
