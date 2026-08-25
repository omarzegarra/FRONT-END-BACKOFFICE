import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { useModal } from "@global/hooks/useModal";
import { toast } from "react-toastify";
import { useState } from "react";
import { useConsultCardStore } from "../modules/consult-card/store/useConsultCardStore";
import { ICustomerDataConsultCard } from "../modules/consult-card/interface/customer-data.interface";
import { downloadCard } from "../modules/consult-card/services/consult-card.service";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { getListDocumentsRequirements, getListDocumentsRequirementsApprove } from "../services/customer-registration.service";
import { downloadDocument } from "../services/natural-person.service";

export const useCustomerCard = () => {
  const [fileUrl, setFileUrl] = useState("");

  const setLoader = useLoaderStore((state) => state.setLoader);

  const showPDF = useModal();

  const { mutateAsync: onShowPdf } = useMutation({
    mutationKey: ["show-card"],
    mutationFn: async ({
      customer,
      approvedFiles,
    }: {
      customer: ICustomerDataConsultCard;
      approvedFiles?: boolean;
    }) => {
      setLoader(true);
      const response = await getListDocumentsRequirements(
        String(customer.customerType),
        String(customer.accountCode),
        String(customer.company),
        String(customer.documentType),
        String(customer.documentNumber),
        approvedFiles
      );

      const file = await downloadDocument({
        codigoEmpresa: String(customer.company),
        codigoCliente: String(customer.accountCode),
        codigoRequisito: response.data[0].codRequisito,
        archivo: response.data[0].descripcion,
        tipoDocumento: response.data[0].tipoDocumento,
      });
      downloadFile(file.data.url, file.data.nombresDocumento);
    },
    onSuccess: () => {
      // const { nombresDocumento, url } = data.data;
      // if (downdload) {
      //   downloadFile(url, nombresDocumento);
      // } else {
      //   setFileUrl(url);
      //   showPDF.openModal();
      // }
    },
    onError: (error) => {
      toast.error(error.message ?? "Error al cargar el documento.", {
        position: "top-right",
      });
    },
    onSettled: () => {
      setLoader(false);
    },
  });


  const { mutateAsync: onShowPdfApprove } = useMutation({
    mutationKey: ["show-card-approve"],
    mutationFn: async ({
      customer,
      approvedFiles,
    }: {
      customer: ICustomerDataConsultCard;
      approvedFiles?: boolean;
    }) => {
      setLoader(true);
      const response = await getListDocumentsRequirementsApprove(
        String(customer.customerType),
        String(customer.accountCode),
        String(customer.company),
        String(customer.documentType),
        String(customer.documentNumber),
        approvedFiles
      );

      const file = await downloadDocument({
        codigoEmpresa: String(customer.company),
        codigoCliente: String(customer.accountCode),
        codigoRequisito: response.data[0].codRequisito,
        archivo: response.data[0].descripcion,
        tipoDocumento: response.data[0].tipoDocumento,
      });
      downloadFile(file.data.url, file.data.nombresDocumento);
    },
    onSuccess: () => {
      // const { nombresDocumento, url } = data.data;
      // if (downdload) {
      //   downloadFile(url, nombresDocumento);
      // } else {
      //   setFileUrl(url);
      //   showPDF.openModal();
      // }
    },
    onError: (error) => {
      toast.error(error.message ?? "Error al cargar el documento.", {
        position: "top-right",
      });
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return {
    showPDF,
    fileUrl,
    onShowPdf,
    onShowPdfApprove
  };
};
