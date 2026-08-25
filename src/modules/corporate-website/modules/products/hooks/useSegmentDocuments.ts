"use client";

import { useState, useEffect, useCallback } from "react";
import { toast } from "react-toastify";
import {
  getSegmentDocuments,
  createSegmentDocument,
  updateSegmentDocument,
} from "../services/product.service";
import {
  mapSegmentDocumentsToDocumentInfoList,
  mapSegmentDocumentsToAttached,
} from "../adapters/segment-document.adapter";
import type { DocumentInfo } from "../components/shared/SharedDocumentsTable/SharedDocumentsTable";
import type { AttachedDocument } from "../interfaces/Documents";
import type { BackendSegmentDocumentItem } from "../types/product-api.types";
import { PRODUCT_COMPANY_ID } from "../constants";
import { getFileNameFromUrl } from "modules/corporate-website/services/files.service";

export function useSegmentDocuments(companySlug: string | undefined, productoId?: number, idFondo?: string | null) {
  const [documentsList, setDocumentsList] = useState<DocumentInfo[]>([]);
  const [rawDocuments, setRawDocuments] = useState<
    BackendSegmentDocumentItem[]
  >([]);
  const [attachedDocuments, setAttachedDocuments] = useState<
    Record<string, AttachedDocument>
  >({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [isAttachModalOpen, setIsAttachModalOpen] = useState(false);
  const [selectedDocumentCode, setSelectedDocumentCode] = useState("");

  const empresaId = companySlug ? PRODUCT_COMPANY_ID[companySlug] : undefined;

  const fetchDocuments = useCallback(async () => {
    if (empresaId === undefined || productoId === undefined) return;

    setIsLoading(true);
    setError(null);
    try {
      const response = await getSegmentDocuments(empresaId, productoId, idFondo);

      const documentos = response.data?.documentos ?? [];

      setRawDocuments(documentos);
      setDocumentsList(mapSegmentDocumentsToDocumentInfoList(documentos));
      setAttachedDocuments(mapSegmentDocumentsToAttached(documentos));
    } catch (err) {
      console.error("Error fetching segment documents:", err);
      setError("Error al cargar los documentos");
    } finally {
      setIsLoading(false);
    }
  }, [empresaId, productoId, idFondo]);

  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  const openAttachModal = useCallback((documentCode: string) => {
    setSelectedDocumentCode(documentCode);
    setIsAttachModalOpen(true);
  }, []);

  const closeAttachModal = useCallback(() => {
    setIsAttachModalOpen(false);
    setSelectedDocumentCode("");
  }, []);

  const saveDocument = useCallback(
    async (
      data: { name: string; file?: File | string | null; link?: string },
      close = true,
    ) => {
      const attachmentData = {
        file: data.file ?? null,
        link: data.link ?? "",
      };

      setAttachedDocuments((prev) => ({
        ...prev,
        [selectedDocumentCode]: attachmentData,
      }));

      if (!close) return;

      if (empresaId === undefined) return;

      const rawDoc = rawDocuments.find(
        (d) => d.codigo === selectedDocumentCode,
      );
      let archivo = "";
      if (data.file) {
        if (typeof data.file === "string") {
          archivo = getFileNameFromUrl(data.file);
        } else if (data.file instanceof File) {
          archivo = data.file.name;
        }
      }

      setIsSaving(true);
      try {
        const payloadPost = {
          idEmpresa: empresaId,
          codigo: selectedDocumentCode,
          archivo,
          enlace: data.link ?? "",
          productoId: productoId ?? null,
        };

        const payloadPut = {
          archivo,
          enlace: data.link ?? "",
        };

        if (rawDoc?.id) {
          await updateSegmentDocument(rawDoc.id, payloadPut);
        } else {
          await createSegmentDocument(payloadPost);
        }

        toast.success("Documento guardado correctamente");
        await fetchDocuments();
        closeAttachModal();
      } catch (err) {
        console.error("Error saving segment document:", err);
        toast.error("Error al guardar el documento");
      } finally {
        setIsSaving(false);
      }
    },
    [
      empresaId,
      productoId,
      selectedDocumentCode,
      rawDocuments,
      fetchDocuments,
      closeAttachModal,
    ],
  );

  const selectedDocumentName =
    rawDocuments.find((d) => d.codigo === selectedDocumentCode)
      ?.nombreDocumento ?? "";

  return {
    documentsList,
    attachedDocuments,
    isLoading,
    isSaving,
    error,
    refreshDocuments: fetchDocuments,
    isAttachModalOpen,
    selectedDocumentName,
    selectedDocumentCode,
    openAttachModal,
    closeAttachModal,
    saveDocument,
  };
}
