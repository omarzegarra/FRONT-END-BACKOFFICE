import { CustomModal } from '@ui/CustomModal/CustomModal';
import { BoxDropzone } from '@ui/BoxDropzone/ui/BoxDropzone';
import { LastMessage } from '@ui/Atoms/LastMessage/LastMessage';
import { useModalUploadSignedDoc } from './useModalUploadSignedDoc';

interface IModalUploadSignedDocProps {
    isOpen: boolean;
    onClose: () => void;
}

export const ModalUploadSignedDoc = ({
    isOpen,
    onClose,
}: IModalUploadSignedDocProps) => {
    const { resetStep, step, message, handleSignedDocUpload, isPending } = useModalUploadSignedDoc();
    const closeModal = () => {
        resetStep();
        onClose();
    };

    return (
        <CustomModal
            onClose={closeModal}
            open={isOpen}>
            {step === 0 && (
                <>
                    <BoxDropzone
                        nextStep={handleSignedDocUpload}
                        onClose={closeModal}
                        isPending={isPending}
                        maxFiles={1}
                        typeFile='pdf'
                    />
                </>
            )}
            {step === 1 && (
                <>
                    <LastMessage
                        closeModal={closeModal}
                        message={message}
                    />
                </>
            )}
        </CustomModal>
    );
};
