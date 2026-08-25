import { useState } from "react";
import { ProvisionItem } from "../interfaces/provisiones.interface";
import httpClient from "@global/providers/HttpProvider/http.service";

export const useDocumentoProvision = () => {

  const [modalPreview, setModalPreview] = useState(false);
  const [documentUrl, setDocumentUrl] = useState<string>("");
  const [currentProvision, setCurrentProvision] =
    useState<ProvisionItem | null>(null);
  const [loadingDocument, setLoadingDocument] = useState(false);
  const [documentError, setDocumentError] = useState<string>("");

  const fetchDocumentBlob = async (apiUrl: string) => {
    try {
      setLoadingDocument(true);
      setDocumentError("");

      const response = await httpClient<{
        data: Blob;
        headers: any;
      }>(apiUrl, {
        method: "get",
        expectedType: "Blob", // 🔥 clave
      });

      return URL.createObjectURL(response.data);

    } finally {
      setLoadingDocument(false);
    }
  };

  const openPreview = async (provision: ProvisionItem) => {
    if (!provision.id_proviope) return;

    setCurrentProvision(provision);
    setModalPreview(true);
    setDocumentUrl("");

    try {
      const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}st-provisiones/api/provisiones/${provision.id_proviope}/documento`;
      const objectUrl = await fetchDocumentBlob(apiUrl);
      setDocumentUrl(objectUrl);
    } catch (error: any) {
      setDocumentError(error.message);
    }
  };

  const closePreview = () => {
    if (documentUrl.startsWith("blob:")) {
      URL.revokeObjectURL(documentUrl);
    }

    setModalPreview(false);
    setDocumentUrl("");
    setCurrentProvision(null);
    setDocumentError("");
  };

  const downloadDocument = async  () => {
    if (!currentProvision?.id_proviope) return;

    const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}st-provisiones/api/provisiones/${currentProvision.id_proviope}/documento`;

    const response = await httpClient<{
      data: Blob;
    }>(apiUrl, {
      method: "get",
      expectedType: "Blob",
    });

    const url = URL.createObjectURL(response.data);

    const link = document.createElement("a");
    link.href = url;
    link.download = `Provision_${currentProvision.id_proviope}.pdf`;
    link.click();

    URL.revokeObjectURL(url);
  };

  const handleIframeError = () => {
    setDocumentError('El documento no se puede visualizar en el navegador');
  };

  return {
    modalPreview,
    documentUrl,
    loadingDocument,
    documentError,
    currentProvision,
    openPreview,
    closePreview,
    downloadDocument,
    handleIframeError
  };
};