import { useState, useEffect, useCallback } from "react";
import { useLoaderStore } from "@global/store/loader/useLoader";
import {
  getProductConfigurations,
  createProductConfiguration,
  updateProductConfiguration,
  deleteProductConfiguration,
  toggleProductConfigurationStatus,
  toggleProductConfigurationDocumentStatus,
  deleteProductConfigurationDocument,
} from "../services/product.service";
import {
  productConfigAdapter,
  type DocumentItem,
} from "../adapters/product-config.adapter";
import { toast } from "react-toastify";
import type { ConfigurationSectionData } from "../components/shared/ConfigurationSection/interfaces/ConfigurationSectionData";
import { PRODUCT_COMPANY_ID } from "../constants";

const mapDocumentsToBackend = (documents: DocumentItem[]) => {
  return documents.map((doc) => ({
    nombreDocumento: doc.name,
    codigo: doc.code,
    estado: doc.status === "active",
  }));
};

export const useProductConfig = (companySlug: string | undefined) => {
  const [loading, setLoading] = useState(false);
  const [sections, setSections] = useState<ConfigurationSectionData[]>([]);
  const [documentsMap, setDocumentsMap] = useState<
    Record<string, DocumentItem[]>
  >({});
  const [page, setPage] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [deletingSection, setDeletingSection] = useState(false);
  const [pendingDeleteDocumentId, setPendingDeleteDocumentId] = useState<
    string | null
  >(null);
  const [deletingDocument, setDeletingDocument] = useState(false);
  const setLoader = useLoaderStore((state) => state.setLoader);

  const empresaId = companySlug ? PRODUCT_COMPANY_ID[companySlug] : undefined;

  const fetchConfig = useCallback(async (showLoader = true) => {
    if (empresaId === undefined) return;

    if (showLoader) setLoading(true);
    try {
      const response = await getProductConfigurations(empresaId, page);
      const { sections: mappedSections, documentsMap: mappedDocuments } =
        productConfigAdapter(response.data.content);

      setSections(mappedSections);
      setDocumentsMap(mappedDocuments);
      setTotalElements(response.data.totalElements);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error("Error fetching product configuration:", error);
    } finally {
      if (showLoader) setLoading(false);
    }
  }, [empresaId, page]);

  useEffect(() => {
    fetchConfig();
  }, [fetchConfig]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const refreshConfig = (showLoader = true) => {
    fetchConfig(showLoader);
  };

  const createSection = async (data: {
    code: string;
    name: string;
    description?: string;
    fondoId?: string;
  }) => {
    if (empresaId === undefined) return;

    setLoading(true);
    try {
      await createProductConfiguration({
        empresaId,
        data: {
          codigoSeccion: data.code,
          nombreSeccion: data.name,
          descripcion: data.description || "N/A",
          cantidadDocumento: 0,
          estado: true,
          documentos: [],
          idFondo: data.fondoId || null,
        },
      });
      toast.success("Sección creada correctamente");
      refreshConfig();
      return true;
    } catch (error) {
      console.error("Error creating section:", error);
      toast.error("Error al crear la sección");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const saveDocumentToSection = async (
    sectionId: string,
    document: { name: string; code: string },
    documentId?: string,
  ) => {
    if (empresaId === undefined) return;

    const section = sections.find((s) => s.id === sectionId);
    if (!section) return;

    const currentDocuments = documentsMap[sectionId] ?? [];

    let updatedDocuments;

    if (documentId) {
      updatedDocuments = currentDocuments.map((doc) => {
        if (doc.id === documentId) {
          return {
            nombreDocumento: document.name,
            codigo: document.code,
            estado: doc.status === "active",
          };
        }
        return {
          nombreDocumento: doc.name,
          codigo: doc.code,
          estado: doc.status === "active",
        };
      });
    } else {
      updatedDocuments = [
        ...mapDocumentsToBackend(currentDocuments),
        {
          nombreDocumento: document.name,
          codigo: document.code,
          estado: true,
        },
      ];
    }

    setLoading(true);
    try {
      await updateProductConfiguration(sectionId, {
        empresaId,
        data: {
          codigoSeccion: section.code,
          nombreSeccion: section.section,
          descripcion: section.description || "N/A",
          cantidadDocumento: updatedDocuments.length,
          estado: section.status,
          documentos: updatedDocuments,
        },
      });
      toast.success(
        documentId ? "Documento actualizado" : "Documento agregado",
      );
      refreshConfig();
      return true;
    } catch (error) {
      console.error("Error saving document:", error);
      toast.error("Error al guardar el documento");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const toggleSectionStatus = async (sectionId: string) => {
    if (empresaId === undefined) return;

    setSections((prev) =>
      prev.map((s) =>
        s.id === sectionId ? { ...s, status: !s.status } : s
      )
    );

    try {
      await toggleProductConfigurationStatus(sectionId, empresaId);
      toast.success("Estado actualizado correctamente");
      refreshConfig(false);
      return true;
    } catch (error) {
      console.error("Error toggling status:", error);
      toast.error("Error al actualizar el estado");
      setSections((prev) =>
        prev.map((s) =>
          s.id === sectionId ? { ...s, status: !s.status } : s
        )
      );
      return false;
    }
  };

  const requestDeleteSection = (sectionId: string) => setPendingDeleteId(sectionId);

  const cancelDeleteSection = () => {
    if (deletingSection) return;
    setPendingDeleteId(null);
  };

  const confirmDeleteSection = async () => {
    if (empresaId === undefined || !pendingDeleteId) return;

    setDeletingSection(true);
    setLoader(true);
    try {
      await deleteProductConfiguration(pendingDeleteId, empresaId);
      toast.success("Sección eliminada correctamente");
      setPendingDeleteId(null);
      refreshConfig(false);
    } catch (error) {
      console.error("Error deleting section:", error);
      toast.error("Error al eliminar la sección");
    } finally {
      setDeletingSection(false);
      setLoader(false);
    }
  };

  const toggleDocumentStatus = async (documentId: string) => {
    setDocumentsMap((prev) => {
      const newMap = { ...prev };
      for (const key of Object.keys(newMap)) {
        newMap[key] = newMap[key].map((doc) =>
          doc.id === documentId
            ? {
                ...doc,
                status: doc.status === "active" ? "inactive" : "active",
              }
            : doc
        );
      }
      return newMap;
    });

    try {
      await toggleProductConfigurationDocumentStatus(documentId);
      toast.success("Estado del documento actualizado correctamente");
      refreshConfig(false);
      return true;
    } catch (error) {
      console.error("Error toggling document status:", error);
      toast.error("Error al actualizar el estado del documento");
      setDocumentsMap((prev) => {
        const newMap = { ...prev };
        for (const key of Object.keys(newMap)) {
          newMap[key] = newMap[key].map((doc) =>
            doc.id === documentId
              ? {
                  ...doc,
                  status: doc.status === "active" ? "inactive" : "active",
                }
              : doc
          );
        }
        return newMap;
      });
      return false;
    }
  };

  const requestDeleteDocument = (documentId: string) =>
    setPendingDeleteDocumentId(documentId);

  const cancelDeleteDocument = () => {
    if (deletingDocument) return;
    setPendingDeleteDocumentId(null);
  };

  const confirmDeleteDocument = async () => {
    if (!pendingDeleteDocumentId) return;

    setDeletingDocument(true);
    setLoader(true);
    try {
      await deleteProductConfigurationDocument(pendingDeleteDocumentId);
      toast.success("Documento eliminado correctamente");
      setPendingDeleteDocumentId(null);
      refreshConfig(false);
    } catch (error) {
      console.error("Error deleting document:", error);
      toast.error("Error al eliminar el documento");
    } finally {
      setDeletingDocument(false);
      setLoader(false);
    }
  };

  return {
    loading,
    sections,
    documentsMap,
    page,
    totalPages,
    totalElements,
    handlePageChange,
    refreshConfig,
    createSection,
    addDocumentToSection: saveDocumentToSection,
    toggleSectionStatus,
    toggleDocumentStatus,
    isDeleteSectionModalOpen: pendingDeleteId !== null,
    deletingSection,
    isDeleteDocumentModalOpen: pendingDeleteDocumentId !== null,
    deletingDocument,
    requestDeleteDocument,
    cancelDeleteDocument,
    confirmDeleteDocument,
    requestDeleteSection,
    cancelDeleteSection,
    confirmDeleteSection,
  };
};
