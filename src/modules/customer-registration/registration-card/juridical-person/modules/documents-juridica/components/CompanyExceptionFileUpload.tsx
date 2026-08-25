"use client";

import { DocumentUploadIcon, EmptyDocumentIcon, TrashIcon } from "@global/icons";
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";

const ACCEPTED_TYPES = {
  "image/jpeg": [".jpeg", ".jpg", ".png"],
};

interface CompanyExceptionFileUploadProps {
  nombreEmpresa: string;
  file: File | null;
  onChange: (file: File | null) => void;
}

export const CompanyExceptionFileUpload = ({
  nombreEmpresa,
  file,
  onChange,
}: CompanyExceptionFileUploadProps) => {
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[], fileRejections: any[]) => {
      setError(null);
      if (fileRejections.length > 0) {
        const code = fileRejections[0].errors[0].code;
        if (code === "file-too-large") {
          setError("El archivo es demasiado grande (máx. 5MB)");
        } else if (code === "file-invalid-type") {
          setError("Solo se aceptan archivos JPEG, JPG o PNG");
        }
        return;
      }
      if (acceptedFiles[0]) {
        onChange(acceptedFiles[0]);
      }
    },
    [onChange],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED_TYPES,
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024,
    multiple: false,
  });

  return (
    <div className="w-full">
      <label className="block text-sm sm:text-base font-medium text-[#14205B] mb-2">
        {nombreEmpresa}
      </label>

      {file ? (
        <div className="flex items-center justify-between border border-gray-100 p-4 rounded-md">
          <div className="flex items-center gap-x-4">
            <EmptyDocumentIcon className="text-[37px] text-blue-200" />
            <div className="flex flex-col font-normal min-w-0 flex-1">
              <span className="text-sm text-blue-400 truncate overflow-hidden whitespace-nowrap text-ellipsis max-w-[200px]">
                {file.name}
              </span>
              <span className="text-xs text-gray-400">
                {(file.size / 1024).toFixed(1)} KB
              </span>
            </div>
          </div>
          <button
            type="button"
            className="bg-[#FDE6E6] w-[30px] h-[30px] flex items-center justify-center rounded-[10px]"
            onClick={() => onChange(null)}
          >
            <TrashIcon className="text-red-100 text-2xl" />
          </button>
        </div>
      ) : (
        <div
          {...getRootProps()}
          className="rounded-[10px] border border-dashed border-[#9FA4BC] min-h-[120px] flex flex-col items-center justify-center cursor-pointer"
        >
          <input {...getInputProps()} />
          <div className="flex flex-col items-center justify-center gap-2 px-4 text-center">
            {isDragActive ? (
              <p className="font-medium text-base text-blue-400">
                Suelta tu archivo aquí
              </p>
            ) : (
              <>
                <DocumentUploadIcon className="text-blue-400 text-[25px]" />
                <p className="font-medium text-base text-blue-400">
                  Arrastra o sube tu archivo
                </p>
                <span className="text-gray-400 font-normal text-xs">
                  Aceptamos solo JPEG, JPG, PNG
                </span>
              </>
            )}
          </div>
        </div>
      )}

      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};
