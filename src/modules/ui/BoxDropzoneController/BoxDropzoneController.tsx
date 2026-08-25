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
import React, { useCallback, useEffect, useImperativeHandle, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Controller, useFormContext } from "react-hook-form";

interface FileDropzoneProps {
  name: string;
  file?: File[];
  accept?: FilesType;
  maxFiles?: number;
  maxSize?: number;
  required?: boolean;
  onChangeFile?: (name: string, file: File[]) => void;
  variant?: "primary" | "secondary";
  showPreview?: boolean;
  classNameContainerFiles?: string;
}

// Permite disparar el explorador de archivos desde un botón externo (ej. "Cargar" del Registro
// Masivo, ver ModalMassRegistration.tsx) además del click/drag nativo sobre el recuadro.
export interface BoxDropzoneControllerHandle {
  open: () => void;
}

export const BoxDropzoneController = React.forwardRef<
  BoxDropzoneControllerHandle,
  FileDropzoneProps
>(({
  name,
  accept = "all",
  maxFiles = 1,
  maxSize = 5 * 1024 * 1024,
  file = [],
  onChangeFile,
  variant = "primary",
  showPreview = true,
  classNameContainerFiles,
}, ref) => {
  const { control, setValue, trigger } = useFormContext();
  const [files, setFiles] = useState<File[]>(file);
  const [error, setError] = useState<string | null>(null);
  const [previewFile, setPreviewFile] = useState(false);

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

      let newFiles =
        maxFiles === 1 ? [acceptedFiles[0]] : acceptedFiles.slice(0, maxFiles);

      setFiles(newFiles);
      if (onChangeFile) {
        onChangeFile(name, newFiles);
      }
      setValue(name, maxFiles === 1 ? newFiles[0] : newFiles);
      trigger(name);
    },
    [maxFiles, maxSize, name, setValue, trigger]
  );

  const removeFile = (index: number) => {
    const newFiles = [...files];
    newFiles.splice(index, 1);
    if (onChangeFile) {
      onChangeFile(name, newFiles);
    }
    setFiles(newFiles);
    setValue(name, maxFiles === 1 ? null : newFiles);
    trigger(name);
  };

  const onTogglePreview = () => {
    setPreviewFile(!previewFile);
  };

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: getAcceptedFileTypes(accept),
    maxFiles,
    maxSize,
    multiple: maxFiles > 1,
    // La File System Access API (showOpenFilePicker) exige que la activación del usuario no se
    // pierda en el camino — al disparar open() desde un botón externo vía ref (ver
    // BoxDropzoneControllerHandle), algunos navegadores la rechazan con un error silencioso que
    // esta librería no recupera con el <input> de respaldo. Forzar el <input type="file"> clásico
    // evita ese caso border, sin depender de qué tan estricto sea el navegador con la activación.
    useFsAccessApi: false,
  });

  useImperativeHandle(ref, () => ({ open }), [open]);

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
          {files.length > 0 && variant === "primary" ? (
            <ul className={cn("mt-4 space-y-2", classNameContainerFiles)}>
              {files.map((file, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between border border-gray-100 p-4 rounded-md"
                >
                  {previewFile && (
                    <FilePreview
                      open={previewFile}
                      handleClose={onTogglePreview}
                      file={file}
                    />
                  )}

                  <div className="flex items-center gap-x-4">
                    <EmptyDocumentIcon className="text-[37px] text-blue-200" />
                    <div className="flex flex-col font-normal min-w-0 flex-1 lg:max-w-[233px]">
                      <span className="text-sm text-blue-400 truncate overflow-hidden whitespace-nowrap text-ellipsis lg:text-lg">
                        {file.name}
                      </span>
                      <span className="text-xs text-gray-250">
                        {file.size} kb
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-x-5 justify-end lg:justify-center">
                    {accept === "pdf" && (
                      <button type="button" onClick={onTogglePreview}>
                        <EyeIcon className="text-blue-200 text-xl lg:text-[31px]" />
                      </button>
                    )}

                    <button
                      className="bg-[#FDE6E6] w-[30px] h-[30px] flex items-center justify-center rounded-[10px] lg:w-[47px] lg:h-[47px]"
                      type="button"
                    >
                      <TrashIcon
                        onClick={() => removeFile(index)}
                        className="text-red-100 text-2xl lg:text-[37px]"
                      />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : files.length >= maxFiles ? (
            // variant "secondary" con el máximo de archivos alcanzado (ej. maxFiles=1 ya con un
            // archivo adjunto): oculta el recuadro "Arrastra o sube..." — la fila con el archivo
            // ya la muestra el bloque de abajo (files.length > 0 && variant === "secondary").
            null
          ) : (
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
                    <p className="text-center font-medium text-base sm:text-[20px] text-blue-400 mt-[10px] mb-[5px]">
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
          )}

          {error && <p className="mt-1 text-sm text-red-600">{error}</p>}

          {fieldState.error && (
            <p className="mt-1 text-sm text-red-600">
              {fieldState.error.message}
            </p>
          )}
          {files.length > 0 && variant === "secondary" && (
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
                  {previewFile && (
                    <FilePreview
                      open={previewFile}
                      handleClose={onTogglePreview}
                      file={file}
                    />
                  )}

                  <div className="flex items-center gap-x-4">
                    <EmptyDocumentIcon className="text-[37px] text-blue-200" />
                    <div className="flex flex-col font-normal min-w-0 flex-1 lg:max-w-[233px]">
                      <span className="text-sm text-blue-400 truncate overflow-hidden whitespace-nowrap text-ellipsis lg:text-lg">
                        {file.name}
                      </span>
                      <span className="text-xs text-gray-250">
                        {file.size} kb
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-x-5 justify-end lg:justify-center">
                    {(accept === "pdf" || accept === "source-funds") &&
                      showPreview && (
                        <button type="button" onClick={onTogglePreview}>
                          <EyeIcon className="text-blue-200 text-xl lg:text-[31px]" />
                        </button>
                      )}

                    <button
                      className="bg-[#FDE6E6] w-[30px] h-[30px] flex items-center justify-center rounded-[10px] lg:w-[47px] lg:h-[47px]"
                      type="button"
                    >
                      <TrashIcon
                        onClick={() => removeFile(index)}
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
});

BoxDropzoneController.displayName = "BoxDropzoneController";
