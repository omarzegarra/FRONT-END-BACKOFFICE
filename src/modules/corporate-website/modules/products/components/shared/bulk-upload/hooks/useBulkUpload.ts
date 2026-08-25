"use client";

import { useCallback, useRef, useState } from "react";
import { toast } from "react-toastify";
import type { FileWithProgress } from "../interfaces";
import {
  ALLOWED_MIME_TYPES,
  ALLOWED_MIME_TYPES_DOCUMENTS,
  MAX_FILE_SIZE,
} from "../constants";

import { PRODUCT_COMPANY_ID } from "../../../../../products/constants";
import {
  bulkUploadProducts,
  bulkUploadDocuments,
  downloadProductTemplate,
  downloadDocumentTemplate,
} from "../../../../../products/services/product.service";
import type { BulkErrorItem } from "../../../../../products/types/product-api.types";

const groupBulkErrors = (items: BulkErrorItem[]): BulkErrorItem[] => {
  const map = new Map<number, BulkErrorItem>();
  for (const e of items) {
    const part = e.campo ? `${e.campo}: ${e.motivo}` : e.motivo;
    const existing = map.get(e.fila);
    if (existing) {
      existing.motivo = `${existing.motivo} | ${part}`;
    } else {
      map.set(e.fila, { fila: e.fila, codigo: e.codigo, campo: null, motivo: part });
    }
  }
  return Array.from(map.values());
};

export function useBulkUpload(
  onClose: () => void,
  onSuccess: (count: number, hasErrors?: boolean) => void,
  companySlug?: string,
  variant: "products" | "documents" = "products",
) {
  const [files, setFiles] = useState<FileWithProgress[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [showPartialError, setShowPartialError] = useState(false);
  const [errorFile, setErrorFile] = useState<{
    base64: string;
    name: string;
  } | null>(null);
  const [errorSummary, setErrorSummary] = useState<{
    successCount: number;
    errorCount: number;
    errors: BulkErrorItem[];
    showDownloadButton: boolean;
  }>({ successCount: 0, errorCount: 0, errors: [], showDownloadButton: true });
  const inputRef = useRef<HTMLInputElement>(null);

  const isValidFile = useCallback(
    (file: File): boolean => {
      if (file.size > MAX_FILE_SIZE) {
        toast.error(`El archivo "${file.name}" supera el límite de 10MB.`);
        return false;
      }
      const allowedMimes =
        variant === "documents" ? ALLOWED_MIME_TYPES_DOCUMENTS : ALLOWED_MIME_TYPES;
      const isZipByExt = file.name.toLowerCase().endsWith(".zip");
      const isValidMime =
        allowedMimes.includes(file.type) ||
        (variant === "documents" && isZipByExt);
      if (!isValidMime) {
        const msg =
          variant === "documents"
            ? `El archivo "${file.name}" no es válido. Solo se permiten archivos ZIP (.zip).`
            : `El archivo "${file.name}" no es válido. Solo se permiten archivos Excel (.xlsx) o ZIP (.zip).`;
        toast.error(msg);
        return false;
      }
      return true;
    },
    [variant],
  );

  const reset = useCallback(() => {
    setFiles([]);
    setIsUploading(false);
    if (inputRef.current) inputRef.current.value = "";
  }, []);

  const handleClose = useCallback(() => {
    reset();
    onClose();
  }, [reset, onClose]);

  const handleFileSelect = useCallback(
    (fileList: FileList | null) => {
      if (!fileList?.length) return;
      const validFiles: FileWithProgress[] = Array.from(fileList)
        .filter(isValidFile)
        .map((file) => ({
          file,
          id: `${file.name}-${crypto.randomUUID()}`,
          progress: 0,
        }));
      if (validFiles.length > 0) {
        setFiles((prev) => [...prev, ...validFiles]);
      }
    },
    [isValidFile],
  );

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      handleFileSelect(e.target.files);
      e.target.value = "";
    },
    [handleFileSelect],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      handleFileSelect(e.dataTransfer.files);
    },
    [handleFileSelect],
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => setIsDragging(false), []);

  const handleRemoveFile = useCallback((id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  }, []);

  const handleDownloadTemplate = useCallback(async () => {
    if (!companySlug) {
      toast.error("No se ha especificado la empresa.");
      return;
    }

    const empresaId = PRODUCT_COMPANY_ID[companySlug];
    if (!empresaId) {
      toast.error("Empresa no soportada.");
      return;
    }

    try {
      const { data, filename } =
        variant === "documents"
          ? await downloadDocumentTemplate(empresaId)
          : await downloadProductTemplate(empresaId);
      const url = URL.createObjectURL(data);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error al descargar plantilla:", error);
      toast.error("No se pudo descargar la plantilla.");
    }
  }, [variant, companySlug]);

  const handleDownloadErrorReport = useCallback(() => {
    if (!errorFile) return;

    try {
      const byteCharacters = atob(errorFile.base64);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = errorFile.name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error("Error downloading error report:", e);
      toast.error("Error al descargar el reporte de errores");
    } finally {
      setShowPartialError(false);
      handleClose();
    }
  }, [errorFile, handleClose]);

  const handleUpload = useCallback(async () => {
    if (files.length === 0) return;
    if (!companySlug) {
      toast.error("No se ha especificado la empresa.");
      return;
    }

    setIsUploading(true);
    const empresaId = PRODUCT_COMPANY_ID[companySlug] ?? 1;

    try {
      setFiles((prev) => prev.map((f) => ({ ...f, progress: 50 })));

      if (variant === "products") {
        const filesToUpload = files.map((f) => f.file);
        const response = await bulkUploadProducts(empresaId, filesToUpload);
        const data = response?.data;
        const registrosExitosos = data?.registrados ?? 0;
        const registrosErrores = data?.errores ?? 0;

        setFiles((prev) => prev.map((f) => ({ ...f, progress: 100 })));

        if (registrosErrores > 0) {
          setFiles([]);
          if (inputRef.current) inputRef.current.value = "";
          onClose();

          const rawErrorList: BulkErrorItem[] = (data?.detalleErrores ?? []).map(
            (e) => ({
              fila: e.fila,
              codigo: e.codigo,
              campo: e.campo,
              motivo: e.motivo,
            }),
          );
          const errorList = groupBulkErrors(rawErrorList);

          setErrorSummary({
            successCount: registrosExitosos,
            errorCount: errorList.length,
            errors: errorList,
            showDownloadButton: !!data?.archivoErroresBase64,
          });

          if (data?.archivoErroresBase64) {
            setErrorFile({
              base64: data.archivoErroresBase64,
              name: data.archivoErroresNombre || "reporte-errores.xlsx",
            });
          }
          setShowPartialError(true);

          if (registrosExitosos > 0) {
            toast.warning(
              `Carga completada parcialmente (${registrosExitosos} éxitos, ${errorList.length} filas con errores)`,
            );
            onSuccess(registrosExitosos, true);
          } else {
            toast.error(
              `Carga fallida: ${errorList.length} filas con errores`,
            );
          }
        } else {
          toast.success("Carga masiva completada con éxito");
          onSuccess(registrosExitosos, false);
          setTimeout(() => {
            handleClose();
          }, 500);
        }
      } else {
        const filesToUpload = files.map((f) => f.file);
        const response = await bulkUploadDocuments(empresaId, filesToUpload);
        const data = response?.data;
        const successCount = data?.successCount ?? data?.inserted?.length ?? 0;
        const errorCount = data?.errorCount ?? data?.errors?.length ?? 0;

        setFiles((prev) => prev.map((f) => ({ ...f, progress: 100 })));

        if (errorCount > 0) {
          setFiles([]);
          if (inputRef.current) inputRef.current.value = "";
          onClose();

          const rawErrors = (data?.errors ?? []) as Array<{
            rowNumber?: number;
            fila?: number;
            codigoProducto?: string | null;
            codigoDocumento?: string | null;
            codigo?: string | null;
            campo?: string | null;
            message?: string;
            motivo?: string;
          }>;

          const rawErrorList: BulkErrorItem[] = rawErrors.map((err) => ({
            fila: err.rowNumber ?? err.fila ?? 0,
            codigo: err.codigoProducto ?? err.codigo ?? null,
            campo: err.codigoDocumento
              ? `${err.codigoDocumento}${err.campo ? " · " + err.campo : ""}`
              : err.campo ?? null,
            motivo: err.message ?? err.motivo ?? "",
          }));
          const errorList = groupBulkErrors(rawErrorList);

          const respAny = data as unknown as {
            archivoErroresBase64?: string;
            archivoErroresNombre?: string;
          };

          setErrorSummary({
            successCount,
            errorCount: errorList.length,
            errors: errorList,
            showDownloadButton: !!respAny?.archivoErroresBase64,
          });

          if (respAny?.archivoErroresBase64) {
            setErrorFile({
              base64: respAny.archivoErroresBase64,
              name: respAny.archivoErroresNombre || "errores_documentos.xlsx",
            });
          }
          setShowPartialError(true);

          if (successCount > 0) {
            toast.warning(
              `Carga completada parcialmente (${successCount} éxitos, ${errorCount} errores)`,
            );
            onSuccess(successCount, true);
          } else {
            toast.error(`Carga fallida: ${errorCount} errores encontrados`);
          }
        } else {
          toast.success("Carga masiva de documentos completada con éxito");
          onSuccess(successCount, false);
          setTimeout(() => {
            handleClose();
          }, 500);
        }
      }
    } catch (error) {
      console.error("Error in bulk upload:", error);
      toast.error("Error al realizar la carga masiva");
    } finally {
      setIsUploading(false);
    }
  }, [files, companySlug, reset, onClose, onSuccess]);

  return {
    files,
    isDragging,
    isUploading,
    showPartialError,
    errorSummary,
    inputRef,
    handleClose,
    handleInputChange,
    handleDrop,
    handleDragOver,
    handleDragLeave,
    handleRemoveFile,
    handleDownloadTemplate,
    handleDownloadErrorReport,
    handleUpload,
    setShowPartialError,
  };
}
