import { useModal } from "@global/hooks/useModal";
import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useQuery } from "@tanstack/react-query";
import { useSendDigitalOfficerSignature } from "modules/customer-registration/hooks/useSendDigitalOfficerSignature";
import { useSendDigitalParticipantSignature } from "modules/customer-registration/hooks/useSendDigitalParticipantSignature";
import { formatCustomerData } from "modules/customer-registration/modules/consult-card/adapter/format-customer-data.adapter";
import { ICustomerDataConsultCard } from "modules/customer-registration/modules/consult-card/interface/customer-data.interface";
import { getCustomersCosultCard } from "modules/customer-registration/modules/consult-card/services/consult-card.service";
import { useConsultCardStore } from "modules/customer-registration/modules/consult-card/store/useConsultCardStore";
import { useConsultCard } from "modules/customer-registration/provider/ConsultCardProvider";
import { useEffect, useState } from "react";

export const useTableConsultCartd = (module: string) => {
  const bodyRequest = useConsultCardStore((state) => state.bodyRequest);
  const urlParams = useConsultCardStore((state) => state.urlParams);
  const setUrlParams = useConsultCardStore((state) => state.setUrlParams);
  const resetBodyRequest = useConsultCardStore((state) => state.reset);
  const setLoader = useLoaderStore((state) => state.setLoader);

  const {
    isOpenModalParticipantSignature,
    onCloseModalParticipantSignature,
    isOpenModalOfficerSignature,
    onCloseModalOfficerSignature,
    modalEditOfficer,
    modalFileObservations,
    resetSelectedCustomers
  } = useConsultCard();


  const advancedFilters = useModal();

  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const { page, size } = urlParams;

  const { data = [], isFetching } = useQuery({
    queryKey: ["customer-consult-card", { page, size, bodyRequest, urlParams }],
    queryFn: async () => {
      if (!bodyRequest.codEmpresa) return [];
      setLoader(true);
      const response = await getCustomersCosultCard(
        page.toString(),
        size.toString(),
        bodyRequest
      );
      setLoader(false);
      const data = formatCustomerData(
        response.data.content,
        String(bodyRequest.codEmpresa),
        module
      );
      setTotalElements(response.data.totalElements);
      setTotalPages(response.data.totalPages);
      resetSelectedCustomers()
      return data;
    },
  });

  const { onSenDigitalSignature } = useSendDigitalParticipantSignature();

  const { onSendDigitalOfficerSignature } = useSendDigitalOfficerSignature();

  const { parentRef, virtualizer } = useVirtualizedRows({
    items: data,
    estimateSize: 120,
  });

  useEffect(() => {
    return () => {
      resetBodyRequest();
    };
  }, []);

  return {
    totalElements,
    totalPages,
    isFetchingDataCustomer: isFetching,
    dataTableCustomer: data,
    setUrlParams,
    size,
    page,
    advancedFilters,
    onSenDigitalSignature,
    isOpenModalParticipantSignature,
    onCloseModalParticipantSignature,
    isOpenModalOfficerSignature,
    onCloseModalOfficerSignature,
    onSendDigitalOfficerSignature,
    bodyRequest,
    modalEditOfficer,
    parentRef,
    virtualizer,
    modalFileObservations
  };
};
