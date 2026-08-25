import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { downloadCardInformationPlaft } from "../service/customer-information.service";

import { useModal } from "@global/hooks/useModal";
import { blobUrl } from "@global/utils/blob-url";
import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { ICardPlaftInformation } from "../interface/download-card-information.interface";

export const useDownloadCardInformation = () => {
  const modalPDF = useModal();

  const [pdfUrl, setPdfUrl] = useState("");

  const setLoader = useLoaderStore((state) => state.setLoader);

  const { mutateAsync: onDownloadCardInformation } = useMutation({
    mutationKey: ["download-card-information"],
    mutationFn: async (data: ICardPlaftInformation) => {
      setLoader(true);
      const response = await downloadCardInformationPlaft({
        codigoCliente: data.customerCode,
        numeroDocumento: data.documentNumber,
        tipoDocumento: data.documentType,
        codigoEmpresa: data.companyCode,
        modo: data.mode,
      });
      return response;
    },
    onSuccess: (response) => {
      console.log({ response: response.headers });
      const url = blobUrl(response.data);
      setPdfUrl(url);
      modalPDF.openModal();
    },
    onError: (error) => {
      toast.error(error.message || "Error al descargar la información");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return {
    onDownloadCardInformation,
    pdfUrl,
    modalPDF,
  };
};
