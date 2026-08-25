import { useModal } from "@global/hooks/useModal";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { useMutation } from "@tanstack/react-query";
import { IDownloadDocument } from "modules/customer-registration/interface/show-document.interface";
import { downloadDocument } from "modules/customer-registration/services/natural-person.service";
import { useState } from "react";
import { toast } from "react-toastify";

export const useDownloadDocument = () => {
  const [fileUrl, setFileUrl] = useState("");

  const setLoader = useLoaderStore((state) => state.setLoader);

  const showPDF = useModal();

  const { mutateAsync } = useMutation({
    mutationKey: ["download-document"],
    mutationFn: async ({
      body,
      download,
      pathName,
      typeCard,
      showModal,
    }: {
      body: IDownloadDocument;
      download?: boolean;
      pathName?: string;
      typeCard?: string;
      showModal?: boolean;
    }) => {
      setLoader(true);
      let bodyFormat:IDownloadDocument = {
        codigoEmpresa: body.codigoEmpresa,
        codigoCliente: body.codigoCliente,
        codigoRequisito: body.codigoRequisito,
        archivo: body.archivo,
      }
      if(body.tipoDocumento) {
        bodyFormat= {
          ...bodyFormat,
          tipoDocumento: body.tipoDocumento,
        }
      }
      return await downloadDocument(bodyFormat);
    },
    onSuccess: (data, { download, pathName, typeCard, showModal }) => {
      const { nombresDocumento = "", url ="" } = data.data ?? {};

      if(!nombresDocumento || !url) {
        toast.error("No se pudo descargar el documento");
        return;
      }
      if (download) {
        downloadFile(url, nombresDocumento);
      } else if (showModal) {
        setFileUrl(url);
        showPDF.openModal();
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
    fileUrl,
    showPDF,
    onDowloadDocument: mutateAsync,
  };
};
