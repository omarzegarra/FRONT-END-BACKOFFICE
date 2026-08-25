"use client";

import { IDENTITY_DOCUMENT_ALLOWED_EXTENSIONS } from "@global/constants/validation";
import { ArrowRightIcon } from "@mui/x-date-pickers";
import { useRef } from "react";
import { UseFormSetValue } from "react-hook-form";
import { toast } from "react-toastify";
import { IdentityDocumentSchema } from "../../identity-document/schema/identity-document.schema";

interface ImageUploadProps {
  name: keyof IdentityDocumentSchema;
  label: string;
  maxSizeInBytes: number;
  setValue: UseFormSetValue<IdentityDocumentSchema>;
  valueUrl: string;
  setFile: (file: File | null) => void;
}

export const ImageUpload = ({
  name,
  label,
  maxSizeInBytes,
  valueUrl,
  setValue,
  setFile,
}: ImageUploadProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const acceptExtensions = IDENTITY_DOCUMENT_ALLOWED_EXTENSIONS.map(
    (ext) => `.${ext}`
  ).join(",");

  const onSelectFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || "";

    if (!file) {
      console.log("No file selected");
      return;
    }

    if (file.size > maxSizeInBytes) {
      toast.error("El tamaño del archivo es demasiado grande.");
      return;
    }

    const newURL = URL.createObjectURL(file);

    setFile(file);

    setValue(name, newURL, { shouldValidate: true });
  };

  return (
    <>
      <div
        className="flex flex-1 border rounded-[10px] border-[#D2EAFD] cursor-pointer"
        onClick={() => inputRef.current?.click()}
      >
        <div className="flex items-center gap-5 p-3">
          <div
            className={`w-[114px] h-[85px] shrink-0 bg-[#D2EAFD] rounded-[10px] bg-center bg-no-repeat`}
            style={{
              backgroundImage: `url(${
                valueUrl ? valueUrl : "/imgs/camera-icon.svg"
              })`,
              backgroundSize: valueUrl ? "cover" : "40px 40px",
            }}
          ></div>
          <div className="flex w-full items-center justify-between">
            <h5 className="text-blue-400 text-sm font-medium">{label}</h5>
            <ArrowRightIcon className="text-[30px]" />
          </div>
        </div>
      </div>
      <input
        type="file"
        className="hidden"
        ref={inputRef}
        id={name}
        name={name}
        accept={acceptExtensions}
        onChange={onSelectFile}
      />
    </>
  );
};
