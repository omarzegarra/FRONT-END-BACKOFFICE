import {
  DocumentUploadIcon,
  EmptyDocumentIcon,
  EyeIcon,
  TrashIcon,
} from "@global/icons";
import { getAcceptedFileTypes, getFileType } from "@global/utils/fileUtils";
import { cn } from "@global/utils/mergeClasses";
import { FilePreview } from "@ui/Atoms/FilePreview/FilePreview";
import { FilesType } from "@ui/BoxDropzone/interfaces/dropzone.interface";
import React, { useCallback, useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Controller, useFormContext } from "react-hook-form";
import { NAME_FILES } from "../../interface/mutiple-files.interface";
import { useRegisterFileUrl } from "../../hooks/useRegisterFileUrl";
import { IFileUrlDropzoneProps } from "../../interface/file-url-dropzone.interface";
import { useDeleteFileSourceFunds } from "../../hooks/useDeleteFileSourceFunds";
import { StatementSourceFunds } from "../../enum";
import { OriginFunds } from "@global/constants/enums";

interface FileDropzoneProps {
  name: string;
  file?: IFileUrlDropzoneProps[];
  accept?: FilesType;
  maxFiles?: number;
  maxSize?: number;
  required?: boolean;
  classNameContainerFiles?: string;
  typeFileSource: NAME_FILES;
}

export const BoxDropzoneFileUrl: React.FC<FileDropzoneProps> = ({
  name,
  accept = "all",
  maxFiles = 1,
  maxSize = 5 * 1024 * 1024,
  file = [],
  classNameContainerFiles,
  typeFileSource,
}) => {
  const { control, setValue, trigger } = useFormContext();
  const [files, setFiles] = useState<IFileUrlDropzoneProps[]>(file);
  const [error, setError] = useState<string | null>(null);
  const [previewFile, setPreviewFile] = useState(false);
  const [urlFilePreview, setUrlFilePreview] = useState<string>("");

  const { onRegisterFileUrl } = useRegisterFileUrl();

  const { onDeleteFile } = useDeleteFileSourceFunds();

  const onDrop = useCallback(
    async (acceptedFiles: File[], fileRejections: any[]) => {
      setError(null);

      if (fileRejections.length > 0) {
        const rejection = fileRejections[0];
        if (rejection.errors[0].code === "file-too-large") {
          setError(
            `El archivo es demasiado grande (máx. ${maxSize / 1024 / 1024}MB)`
          );
        } else if (rejection.errors[0].code === "file-invalid-type") {
          setError("Tipo de archivo no soportado");
        }
        return;
      }

      if (acceptedFiles.length > maxFiles) {
        setError(`Solo se permiten hasta ${maxFiles} archivos`);
        return;
      }

      const response = await onRegisterFileUrl({
        files: acceptedFiles,
        typeFileSourceName: typeFileSource,
      });

      setFiles(response);

      setValue(name, response);
      trigger(name);
    },
    [maxFiles, maxSize, name, setValue, trigger]
  );

  const removeFile = async (file: IFileUrlDropzoneProps) => {
    const keyOrigin =
      typeFileSource === StatementSourceFunds.donationFile
        ? OriginFunds.DONATION
        : typeFileSource === StatementSourceFunds.salePropertyFile
        ? OriginFunds.SALE_OF_MOVABLE_IMMOVABLE_PROPERTY
        : OriginFunds.SUCCESSION_ADVANCEMENT_OF_LEGITIMATE;

    const response = await onDeleteFile({
      fileName: file.name,
      typeFileSource: typeFileSource,
      keyOrigin,
    });
    if (!response.status) return;
    const newFiles = files.filter((f) => f !== file);
    setFiles(newFiles);
    setValue(name, maxFiles === 1 ? null : newFiles);
    trigger(name);
  };

  const onOpenPreview = (url: string) => {
    setUrlFilePreview(url);
    setPreviewFile(true);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: getAcceptedFileTypes(accept),
    maxFiles,
    maxSize,
    multiple: maxFiles > 1,
  });

  useEffect(() => {
    if (file && file.length > 0) {
      setFiles(file);
    }
  }, [file]);

  return (
    <Controller
      name={name}
      control={control}
      render={({ fieldState }) => (
        <div className="w-full">
          {previewFile && (
            <FilePreview
              open={previewFile}
              handleClose={() => setPreviewFile(false)}
              fileUrl={urlFilePreview}
            />
          )}

          <div
            {...getRootProps()}
            className="rounded-[10px] border border-dashed border-[#9FA4BC] min-h-[138px] flex flex-col items-center justify-center"
          >
            <input {...getInputProps()} />
            <div className="flex flex-col items-center justify-center gap-2">
              {isDragActive ? (
                <p className="text-center font-medium text-[20px] text-blue-400 mt-[10px] mb-[5px]">
                  Suelta {maxFiles === 1 ? "tu archivo" : "tus archivos"} aquí
                </p>
              ) : (
                <>
                  <DocumentUploadIcon className="text-blue-400 text-[25px]" />
                  <p className="text-center font-medium text-[20px] text-blue-400 mt-[10px] mb-[5px]">
                    Arrastra o sube{" "}
                    {maxFiles === 1 ? "tu archivo" : "tus archivos"}
                  </p>
                  <span className="text-gray-250 font-normal text-xs">
                    Aceptamos solo {getFileType(accept)}
                  </span>
                </>
              )}
            </div>
          </div>

          {error && <p className="mt-1 text-sm text-red-600">{error}</p>}

          {fieldState.error && (
            <p className="mt-1 text-sm text-red-600">
              {fieldState.error.message}
            </p>
          )}
          {files.length > 0 && (
            <ul
              className={cn(
                "mt-4 space-y-2 max-h-80 overflow-y-auto",
                classNameContainerFiles
              )}
            >
              {files.map((file, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between border border-gray-100 p-4 rounded-md"
                >
                  <div className="flex items-center gap-x-4 max-w-[300px] lg:max-w-[233px]">
                    <EmptyDocumentIcon className="text-[37px] text-blue-200" />
                    <span className="text-sm text-blue-400 truncate overflow-hidden whitespace-nowrap text-ellipsis lg:text-lg">
                      {file.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-x-5 justify-end lg:justify-center">
                    <button
                      type="button"
                      onClick={() => onOpenPreview(file.url)}
                    >
                      <EyeIcon className="text-blue-200 text-xl lg:text-[31px]" />
                    </button>

                    <button
                      className="bg-[#FDE6E6] w-[30px] h-[30px] flex items-center justify-center rounded-[10px] lg:w-[47px] lg:h-[47px]"
                      type="button"
                    >
                      <TrashIcon
                        onClick={() => removeFile(file)}
                        className="text-red-100 text-2xl lg:text-[37px]"
                      />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    />
  );
};
