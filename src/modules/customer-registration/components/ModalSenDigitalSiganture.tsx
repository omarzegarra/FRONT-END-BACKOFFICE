import { IModalPropsComponent } from "@global/interface/modals.interface";
import { ConfirmationModal } from "@ui/Atoms/ConfirmationModal/ConfirmationModal";
import { CustomModal } from "@ui/CustomModal/CustomModal";

interface ModalSenDigitalSigantureProps extends IModalPropsComponent {
  titleMessage?: string;
  handleSendSignature: () => void;
}

export const ModalSenDigitalSiganture = ({ onClose, open, titleMessage, handleSendSignature }:ModalSenDigitalSigantureProps) => {
  return (
    <CustomModal
      open={open}
      onClose={onClose}
    >
      <ConfirmationModal handleNextStep={handleSendSignature} handlePrevStep={onClose}  message={titleMessage} />
    </CustomModal>
  )
}
