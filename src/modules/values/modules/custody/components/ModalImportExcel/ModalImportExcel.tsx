import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalImportExcel } from "./useModalImportExcel";
import { BoxDropzone } from "@ui/BoxDropzone/ui/BoxDropzone";
import { LastMessage } from "@ui/Atoms/LastMessage/LastMessage";

interface ModalImportExcelProps {
  open: boolean;
  handleClose: () => void;
}

export const ModalImportExcel = ({
  handleClose,
  open,
}: ModalImportExcelProps) => {
  const {
    step,
    handleImportExcel,
    resetStep,
    isPending,
    message,
  } = useModalImportExcel();

  const closeModal = () => {
    resetStep();
    handleClose();
  };

  return (
    <CustomModal open={open} onClose={handleClose}>
      {step === 0 && (
        <BoxDropzone
          nextStep={handleImportExcel}
          onClose={closeModal}
          maxFiles={1}
          typeFile="xlsx"
          isPending={isPending}
        />
      )}
      {step === 1 && (
        <>
          <LastMessage closeModal={closeModal} message={message} />
        </>
      )}
    </CustomModal>
  );
};
