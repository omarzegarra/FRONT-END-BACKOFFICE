import { BoxDropzone } from "@ui/BoxDropzone/ui/BoxDropzone";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import React from "react";

interface IModalUploadFileProps {
  isOpen: boolean;
  onClose: () => void;
  files: File[];
  isPending: boolean;
  uploadFile: (files: File[]) => void;
}

export const UploadFileModal = ({
  isPending,
  isOpen,
  onClose,
  files,
  uploadFile,
}: IModalUploadFileProps) => {
  if(!isOpen) return null

  return (
    <CustomModal onClose={onClose} open={isOpen}>
      <BoxDropzone
        nextStep={uploadFile}
        onClose={onClose}
        isPending={isPending}
        typeFile="pdf"
        maxFiles={5}
        defaultValue={files}
        hideUploadButton={false}
        simulateUpload={false}
      />
    </CustomModal>
  );
};
