import { useModal } from "@global/hooks/useModal";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { useQuery } from "@tanstack/react-query";
import { formatFilesObservationCustomerAdapter } from "modules/customer-registration/adapter/files-observation-customer.adapter";
import { useGetFileObservation } from "modules/customer-registration/hooks/useGetFileObservation";
import { useConsultCard } from "modules/customer-registration/provider/ConsultCardProvider";
import { getAllFileObservations } from "modules/customer-registration/services/services-customer-card.service";
import { useState } from "react";

export const useModalObservationsFile = () => {
  const [fileUrl, setfileUrl] = useState("");

  const { customer } = useConsultCard();

  const { onGetFileObservation } = useGetFileObservation();

  const modalPreviewFile = useModal();

  const { data, isFetching } = useQuery({
    queryKey: ["observations-file-customer", { customer }],
    queryFn: async () => {
      const response = await getAllFileObservations(
        String(customer?.accountCode) ?? "",
        customer?.company || ""
      );
      const data = formatFilesObservationCustomerAdapter(response.data);
      return data;
    },
    initialData: [],
  });

  const onDownloadFile = async (idFile: string) => {
    const response = await onGetFileObservation(idFile);
    downloadFile(response.data.url, response.data.nombreDocumento);
  };

  const onShowFile = async (idFile: string) => {
    const file = await onGetFileObservation(idFile);
    modalPreviewFile.openModal();
    setfileUrl(file.data.url);
  };

  return { data, isFetching, onDownloadFile, onShowFile, fileUrl, modalPreviewFile };
};
