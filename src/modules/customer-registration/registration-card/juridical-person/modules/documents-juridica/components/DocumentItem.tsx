import { useModal } from "@global/hooks/useModal";
import { EyeIcon, FileIcon, TrashIcon } from "@global/icons";
import UploadIcon from "@global/icons/modules/UploadIcon";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { DropzoneDocumentsJuridica, IFileUrlDropzoneProps } from "./DropzoneDocumentsJuridica";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { FilePreview } from "@ui/Atoms/FilePreview/FilePreview";
import { useEffect } from "react";

interface Props {
  title: string;
  description?: string;
  requirementCode: string;
  typeFile: string;
  isOptional?: boolean;
  uploadedFiles?: IFileUrlDropzoneProps[];
  onFilesUpload?: (files: IFileUrlDropzoneProps[], requirementCode: string) => void;
  onFileDelete?: (requirementCode: string, fileName: string) => void;
}

export const DocumentItem = ({
  title,
  description,
  requirementCode,
  typeFile,
  isOptional = false,
  uploadedFiles = [],
  onFilesUpload,
  onFileDelete
}: Props) => {
  const [files, setFiles] = useState<IFileUrlDropzoneProps[]>(uploadedFiles);
  const [previewFile, setPreviewFile] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");
  const uploadFileModal = useModal();

  useEffect(() => {
    setFiles(uploadedFiles);
  }, [uploadedFiles]);

  const handleOpenPreview = (url: string) => {
    setPreviewUrl(url);
    setPreviewFile(true);
  };

  const handleDeleteFile = (file: IFileUrlDropzoneProps, index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    onFileDelete?.(requirementCode, file.name);
  };

  const handleSaveFile = (selectedFiles: IFileUrlDropzoneProps[]) => {
    if (selectedFiles.length === 0) {
      toast.error("Por favor selecciona un archivo");
      return;
    }

    // Los archivos seleccionados reemplazan a los anteriores
    setFiles(selectedFiles);
    onFilesUpload?.(selectedFiles, requirementCode);
    uploadFileModal.closeModal();
  };

  return (
    <div className="border border-blue-100 rounded-lg p-4 space-y-4">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div className="space-y-2 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-lg font-medium">{title}</h2>
            {isOptional && (
              <span className="text-xs font-medium bg-amber-100 text-amber-700 border border-amber-300 rounded-full px-2 py-0.5">
                Excepción
              </span>
            )}
          </div>
          <p className="text-sm text-zinc-500">{description}</p>
        </div>
        <button
          className="border-2 border-blue-200 text-blue-200 rounded-lg px-4 py-2 inline-flex items-center gap-2 self-end max-w-[180px] w-full hover:bg-blue-50 transition-colors"
          onClick={uploadFileModal.openModal}
        >
          <UploadIcon className="size-6" />
          Subir archivo
        </button>
      </header>

      <CustomModal
        open={uploadFileModal.open}
        onClose={uploadFileModal.closeModal}
        width="600px"
      >
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-900">Carga de archivos</h2>

          <DropzoneDocumentsJuridica
            maxFiles={5}
            accept="pdf"
            typeFile={typeFile}
            requirementCode={requirementCode}
            file={[]}
            uploadedFiles={[]}
          >
            {({ files: dropzoneFiles }) => (
              <CustomButton
                className="w-full"
                onClick={() => {
                  if (dropzoneFiles.length > 0) {
                    handleSaveFile(dropzoneFiles);
                    uploadFileModal.closeModal();
                  } else {
                    toast.error("Por favor selecciona un archivo");
                  }
                }}
              >
                Guardar
              </CustomButton>
            )}
          </DropzoneDocumentsJuridica>
        </div>
      </CustomModal>

      {previewFile && (
        <FilePreview
          open={previewFile}
          handleClose={() => setPreviewFile(false)}
          fileUrl={previewUrl}
        />
      )}

      <div className="w-full flex flex-col gap-4">
        {files?.map((file, index) => (
          <div
            key={index}
            className="bg-blue-100 w-full p-2 inline-flex items-center gap-2 rounded-lg"
          >
            <FileIcon fontSize="large" className="text-blue-200" />
            <div className="space-y-1 flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{file.name}</p>
            </div>
            <div className="flex items-center gap-x-2 flex-shrink-0">
              <button
                type="button"
                onClick={() => handleOpenPreview(file.url)}
                className="hover:bg-blue-200/50 p-2 rounded-lg transition-colors"
              >
                <EyeIcon className="text-blue-500 text-xl" />
              </button>
              <button
                type="button"
                onClick={() => handleDeleteFile(file, index)}
                className="p-2 flex items-center justify-center rounded-lg hover:bg-red-50 transition-colors"
              >
                <TrashIcon className="text-red-500 text-lg" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
