import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useSteps } from "modules/customer-registration/hooks/useSteps";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { urlToBlob } from "@global/utils/blob-url";
import { mimeToExt } from "@global/utils/mimeFromExtension";
import { toast } from "react-toastify";
import {
  deleteFileJuridical,
  uploadDocumentsMasive,
} from "modules/customer-registration/services/jurical-person.service";
import { IFileUrlDropzoneProps } from "../components/DropzoneDocumentsJuridica";
import { useModal } from "@global/hooks/useModal";
import { formatFileName } from "../utils/format-document-name";

interface UseDocumentsJuridicaLogicProps {
  sectionsData: any;
  company: string;
  clientCode: string;
  documentNumber: string;
  documentType: string;
  userCode: string;
  blobs: any;
}

export const useDocumentsJuridicaLogic = ({
  sectionsData,
  company,
  clientCode,
  documentNumber,
  documentType,
  blobs,
}: UseDocumentsJuridicaLogicProps) => {
  const setLoader = useLoaderStore((state) => state.setLoader);
  const queryClient = useQueryClient();
  const modalException = useModal();
  const { nextStep } = useSteps();

  const { mutateAsync: uploadFile } = useMutation({
    mutationFn: async ({
      files,
      requirementCode,
      previousFiles = [],
    }: {
      files: IFileUrlDropzoneProps[];
      requirementCode: string;
      previousFiles?: IFileUrlDropzoneProps[];
    }) => {
      setLoader(true);

      // Reemplazo: eliminamos los archivos previos del requisito antes de subir los nuevos
      for (const previousFile of previousFiles) {
        await deleteFileJuridical({
          companyCode: company,
          clientCode,
          requirementKey: requirementCode,
          filename: previousFile.name,
        });
      }

      const formData = new FormData();
      for (const file of files) {
        const blob = await urlToBlob(file.url);
        const fileName = formatFileName(file.name);
        formData.append("file", blob, fileName);
      }

      return uploadDocumentsMasive({
        data: formData,
        documentNumber,
        companyCode: company,
        clientCode,
        documentType,
        requirementKey: requirementCode,
      });
    },
    onSuccess: () => {
      toast.success("Documento cargado correctamente");
      queryClient.invalidateQueries({ queryKey: ["list-affidavits"] });
      queryClient.invalidateQueries({
        queryKey: ["list-documents-juridical", company, clientCode],
      });
      queryClient.invalidateQueries({
        queryKey: ["list-documents-juridical-files", company, clientCode],
      });
    },
    onError: (error: any) => {
      toast.error(error.message || "Error al cargar el documento");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const { mutateAsync: removeFile } = useMutation({
    mutationFn: async ({
      requirementKey,
      fileName,
    }: {
      requirementKey: string;
      fileName: string;
    }) => {
      setLoader(true);
      return deleteFileJuridical({
        companyCode: company,
        clientCode,
        requirementKey,
        filename: fileName,
      });
    },
    onSuccess: (data) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: ["list-affidavits"] });
      queryClient.invalidateQueries({
        queryKey: ["list-documents-juridical", company, clientCode],
      });
      queryClient.invalidateQueries({
        queryKey: ["list-documents-juridical-files", company, clientCode],
      });
    },
    onError: (error: any) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const handleFilesUpload = async (
    files: IFileUrlDropzoneProps[],
    requirementCode: string,
  ) => {
    const documentItem = sectionsData
      ?.flatMap((section: any) => section.requirements)
      .find((item: any) => item.requirementCode.toString() === requirementCode);

    if (!documentItem) return;
    if (!documentItem.requisiteType?.trim()) {
      toast.error("El requisito no tiene una clave valida para subir archivos");
      return;
    }

    const previousFiles: IFileUrlDropzoneProps[] = (blobs ?? [])
      .filter(
        (blob: any) =>
          blob?.code?.toString() === requirementCode &&
          blob?.requirementKey === documentItem.requisiteType,
      )
      .map((blob: any) => ({ name: blob.name, url: blob.url }));

    await uploadFile({
      files,
      requirementCode: documentItem.requisiteType,
      previousFiles,
    });
  };

  const handleFileDelete = async (requirementCode: string, fileName: string) => {
    const documentItem = sectionsData
      ?.flatMap((section: any) => section.requirements)
      .find((item: any) => item.requirementCode.toString() === requirementCode);

    if (!documentItem) return;
    if (!documentItem.requisiteType?.trim()) return;
    if (!fileName) return;

    await removeFile({
      requirementKey: documentItem.requisiteType,
      fileName,
    });
  };

  const getFilesByRequirementCode = (code: string): IFileUrlDropzoneProps[] => {
    const documentItem = sectionsData
      ?.flatMap((section: any) => section.requirements)
      .find((item: any) => item.requirementCode.toString() === code);

    if (!documentItem) return [];
    if (!documentItem.requisiteType?.trim()) return [];

    return (
      blobs
        ?.filter(
          (blob: any) =>
            blob?.code?.toString() ===
              documentItem.requirementCode.toString() &&
            blob?.requirementKey === documentItem.requisiteType,
        )
        .map((blob: any) => ({
          name: blob.name,
          url: blob.url,
        })) || []
    );
  };

  const onSubmit = () => {
    modalException.openModal();
  };

  return {
    handleFilesUpload,
    handleFileDelete,
    getFilesByRequirementCode,
    onSubmit,
    modalException,
  };
};
