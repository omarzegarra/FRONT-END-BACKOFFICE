import {
  DocumentUploadIcon,
  EmptyDocumentIcon,
  EyeIcon,
  TrashIcon,
} from "@global/icons";
import { getAcceptedFileTypes, getFileType } from "@global/utils/fileUtils";
import { FilesType } from "@ui/BoxDropzone/interfaces/dropzone.interface";
import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Controller, useFormContext } from "react-hook-form";

interface FileDropzoneProps {
  name: string;
  accept?: FilesType;
  maxFiles?: number;
  maxSize?: number;
}

export const BoxDropzoneExceptionFile: React.FC<FileDropzoneProps> = ({
  name,
  accept = "all",
  maxFiles = 1,
  maxSize = 5 * 1024 * 1024,
}) => {
  const { control, setValue, trigger } = useFormContext();
  const [error, setError] = useState<string | null>(null);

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

      setValue(name, acceptedFiles[0]);
      trigger(name);
    },
    [maxFiles, maxSize, name, setValue, trigger]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: getAcceptedFileTypes(accept),
    maxFiles,
    maxSize,
    multiple: maxFiles > 1,
  });

  return (
    <Controller
      name={name}
      control={control}
      render={({ fieldState, field }) => {
        const value = field.value as File | null;

        const removeFile = async () => {
          // const newFiles = files.filter((f) => f !== file);
          setValue(name, null);
          trigger(name);
        };

        return (
          <div className="w-full">
            {!value ? (
              <>
                <div
                  {...getRootProps()}
                  className="rounded-[10px] border border-dashed border-[#9FA4BC] min-h-[138px] flex flex-col items-center justify-center"
                >
                  <input {...getInputProps()} />
                  <div className="flex flex-col items-center justify-center gap-2">
                    {isDragActive ? (
                      <p className="text-center font-medium text-[20px] text-blue-400 mt-[10px] mb-[5px]">
                        Suelta {maxFiles === 1 ? "tu archivo" : "tus archivos"}{" "}
                        aquí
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
                {fieldState.error && (
                  <p className="mt-1 text-sm text-red-600">
                    {fieldState.error.message}
                  </p>
                )}
              </>
            ) : (
              <div className="flex items-center justify-between border border-gray-100 p-4 rounded-md">
                <div className="flex items-center gap-x-4 max-w-[300px] lg:max-w-[233px]">
                  <EmptyDocumentIcon className="text-[37px] text-blue-200" />
                  <span className="text-sm text-blue-400 truncate overflow-hidden whitespace-nowrap text-ellipsis lg:text-lg">
                    {value.name}
                  </span>
                </div>

                <div className="flex items-center gap-x-5 justify-end lg:justify-center">
                  <button
                    className="bg-[#FDE6E6] w-[30px] h-[30px] flex items-center justify-center rounded-[10px] lg:w-[47px] lg:h-[47px]"
                    type="button"
                  >
                    <TrashIcon
                      onClick={removeFile}
                      className="text-red-100 text-2xl lg:text-[37px]"
                    />
                  </button>
                </div>
              </div>
            )}

            {/* {error && <p className="mt-1 text-sm text-red-600">{error}</p>} */}
          </div>
        );
      }}
    />
  );
};
