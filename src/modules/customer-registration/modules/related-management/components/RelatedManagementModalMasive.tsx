import { CustomModal } from "@ui/CustomModal/CustomModal";
import { IMassiveUploadFormatResponse } from "../interfaces/related-management.interface";
import { ModalMassiveFirstStep } from "./ModalMassiveFirstStep";
import { ModalMassiveSecondSteps } from "./ModalMassiveSecondSteps";

interface Props {
  onClose: () => void;
  open: boolean;
  handleUpload?: (file: File[]) => Promise<void>;
  isPending?: boolean;
  uploadMassiveData: IMassiveUploadFormatResponse;
  steps?: number;
  resetStep?: () => void;
  handleDownloadTemplate: (e:React.MouseEvent<HTMLButtonElement>) => void
}

export const RelatedManagementModalMasive = ({
  handleUpload,
  onClose,
  open,
  isPending,
  uploadMassiveData,
  steps,
  resetStep,
  handleDownloadTemplate
}: Props) => {
  if (!open) return null;

  const handleClose = () => {
    onClose();
    resetStep();
  }

  const getSteps = () => {
    if(steps === 0) {
      return (
        <ModalMassiveFirstStep
          onClose={handleClose}
          handleUpload={handleUpload}
          isPending={isPending}
          handleDownloadTemplate={handleDownloadTemplate}
        />
      )
    }

    return (
      <ModalMassiveSecondSteps
        onClose={handleClose}
        uploadMassiveData={uploadMassiveData}
      />
    )
  }

  return (
    <CustomModal open={open} onClose={handleClose}>
     {getSteps()}
    </CustomModal>
  );
};
