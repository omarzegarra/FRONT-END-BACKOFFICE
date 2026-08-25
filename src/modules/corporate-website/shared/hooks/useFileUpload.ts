import { useCallback } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import {
  uploadFile,
  deleteFile,
  uploadVideo,
  deleteVideo,
} from "../../services/files.service";

interface UseFileUploadOptions {
  prefix: string;
  companyId?: number;
  kind?: "file" | "video";
  successMessage?: string;
  deleteSuccessMessage?: string;
}

export const useFileUpload = ({
  prefix,
  kind = "file",
  successMessage = "Archivo subido correctamente al servidor",
  deleteSuccessMessage = "Imagen eliminada correctamente del servidor",
}: UseFileUploadOptions) => {
  const upload = kind === "video" ? uploadVideo : uploadFile;
  const remove = kind === "video" ? deleteVideo : deleteFile;

  const uploadMutation = useMutation({
    mutationKey: ["corporate-website", "upload-file", kind, prefix],
    mutationFn: (file: File) => upload({ file, prefix }),
    onSuccess: () => {
      toast.success(successMessage);
    },
    onError: (error: unknown) => {
      const message =
        error && typeof error === "object" && "message" in error
          ? String((error as { message: unknown }).message)
          : "Error al subir la imagen";
      toast.error(message);
    },
  });

  const deleteMutation = useMutation({
    mutationKey: ["corporate-website", "delete-file", kind],
    mutationFn: (fileUrlOrName: string) => remove({ fileUrlOrName }),
    onSuccess: () => {
      toast.success(deleteSuccessMessage);
    },
    onError: (error: unknown) => {
      const message =
        error && typeof error === "object" && "message" in error
          ? String((error as { message: unknown }).message)
          : "Error al eliminar el archivo del servidor";
      toast.error(message);
    },
  });

  const onUpload = useCallback(
    async (file: File): Promise<string | null> => {
      try {
        const { url } = await uploadMutation.mutateAsync(file);
        return url;
      } catch {
        return null;
      }
    },
    [uploadMutation],
  );

  const onDelete = useCallback(
    async (fileUrlOrName: string): Promise<void> => {
      await deleteMutation.mutateAsync(fileUrlOrName);
    },
    [deleteMutation],
  );

  return {
    onUpload,
    onDelete,
    isUploading: uploadMutation.isPending,
    isDeleting: deleteMutation.isPending,
    error: uploadMutation.error ?? deleteMutation.error,
  };
};
