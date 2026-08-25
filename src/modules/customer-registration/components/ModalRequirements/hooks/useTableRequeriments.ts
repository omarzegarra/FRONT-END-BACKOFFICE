import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { urlToBlob } from "@global/utils/blob-url";
import { mimeToExt } from "@global/utils/mimeFromExtension";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useDownloadDocument } from "modules/customer-registration/hooks/customer-registration/useDownloadDocument";
import { IListRequirements } from "modules/customer-registration/interface/customer-requirements.interface";
import { IRegisterAffidavitDataBody } from "modules/customer-registration/interface/register-affidavits-data.interface";
import { IDownloadDocument } from "modules/customer-registration/interface/show-document.interface";
import { useConsultCard } from "modules/customer-registration/provider/ConsultCardProvider";
import { formatFileName } from "modules/customer-registration/registration-card/juridical-person/modules/documents-juridica/utils/format-document-name";
import { IFileUrlDropzoneProps } from "modules/customer-registration/registration-card/natural-person/modules/statement-source-funds/interface/file-url-dropzone.interface";
import {
  registerAffidavitsData,
  uploadDocumentsMasive,
} from "modules/customer-registration/services/jurical-person.service";
import { useState } from "react";
import { toast } from "react-toastify";

export const useTableRequeriments = () => {
  const { fileUrl, showPDF, onDowloadDocument } = useDownloadDocument();
  const [editingRequirement, setEditingRequirement] =
    useState<IListRequirements>(null);

  const { customer } = useConsultCard();
  const queryClient = useQueryClient();
  const userCode = useAuthStore((state) => state.code);
  const dateFormater = (date: string) => {
    if (!date) return "--/--/----";
    const dateObj = date.split("T");
    const dateParts = dateObj[0].split("-");
    const year = dateParts[0];
    const month = dateParts[1].padStart(2, "0");
    const day = dateParts[2].padStart(2, "0");
    return `${day}/${month}/${year}`;
  };

  const isDisabled = (document: IListRequirements) => {
    return (
      //!document.companyCode ||
      !document.customerCode ||
      !document.attachmentPath ||
      !document.attachmentDate
    );
  };

  type DownloadDocumentWithTipo = IDownloadDocument & {
    tipoDocumento?: string;
  };

  const transformBodyDocument = (
    document: IListRequirements,
  ): DownloadDocumentWithTipo => {
    let body: DownloadDocumentWithTipo = {
      codigoEmpresa: document.companyCode.toString(),
      codigoCliente: document.customerCode,
      codigoRequisito: document.requirementCode.toString(),
      archivo: document.attachmentPath,
    };
    if (document.requirementCode === 999) {
      body = {
        ...body,
        tipoDocumento: document.documentType,
      };
    }
    return body;
  };

  const handleOpenDocument = (document: IListRequirements) => {
    onDowloadDocument({
      body: transformBodyDocument(document),
      showModal: true,
      pathName: document.attachmentPath,
      typeCard: document.documentType,
    });
  };

  const handleDownloadDocument = (document: IListRequirements) => {
    onDowloadDocument({
      body: transformBodyDocument(document),
      download: true,
      pathName: document.attachmentPath,
      typeCard: document.documentType,
    });
  };

  const handleOpenEditModal = (requirement: IListRequirements) => {
    setEditingRequirement(requirement);
  };

  const handleCloseEditModal = () => {
    setEditingRequirement(null);
  };

  const setLoader = useLoaderStore((state) => state.setLoader);

  const { mutateAsync, isPending: isUploadingSingleDocument } = useMutation({
    mutationFn: (body: IRegisterAffidavitDataBody) => {
      setLoader(true);
      return registerAffidavitsData(body);
    },
    onSuccess: async () => {
      toast.success(`Documento cargado correctamente`);
      await queryClient.invalidateQueries({
        queryKey: ["customer-requirements-list"],
      });
      handleCloseEditModal();
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  console.log(editingRequirement)

  const { mutateAsync: uploadFile, isPending: isUploadingMasiveDocuments } = useMutation({
    mutationFn: async ({ files }: { files: File[] }) => {
      setLoader(true);
      const formData = new FormData();
      for (const file of files) {
        const fileName = formatFileName(file.name);
        formData.append("file", file, fileName);
      }

      return uploadDocumentsMasive({
        data: formData,
        documentNumber: customer.documentNumber,
        companyCode: customer.company,
        clientCode: customer.accountCode.toString(),
        documentType: customer.documentType.toString(),
        requirementKey: editingRequirement.documentType,
      });
    },
    onSuccess: async () => {
      toast.success("Documentos cargados correctamente");
      await queryClient.invalidateQueries({
        queryKey: ["customer-requirements-list"],
      });
      handleCloseEditModal();
    },
    onError: (error: any) => {
      toast.error(error.message || "Error al cargar el documento");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const handleUploadDocument = async (file: File[]) => {
    if (editingRequirement.requirementCode === 999) {
      const formData = new FormData();
      formData.append("file", file[0]);
      await mutateAsync({
        clientCode: String(customer.accountCode),
        companyCode: customer.company,
        documentNumber: customer.documentNumber,
        nameFile: editingRequirement.documentType,
        data: formData,
        requirementCode: true,
        codusu: userCode,
      });
      return;
    }

    await uploadFile({ files: file });
  };

  const isMasiveUpload = editingRequirement?.requirementCode !== 999 && editingRequirement?.personType === "2";
  const isUploadingDocument =
    isUploadingSingleDocument || isUploadingMasiveDocuments;

  return {
    showPDF,
    handleOpenDocument,
    handleDownloadDocument,
    fileUrl,
    dateFormater,
    isDisabled,
    handleOpenEditModal,
    handleCloseEditModal,
    editingRequirement,
    handleUploadDocument,
    customer,
    isMasiveUpload,
    isUploadingDocument,
  };
};
