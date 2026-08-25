import { CustomModal } from "@ui/CustomModal/CustomModal"
import { FormReturnSubscription } from "./FormReturnSubscription";

interface Props {
    onClose: () => void;
    isOpen: boolean;
    onCloseModalInvesmentInfo: () => void;

}

export const ModalReturnSubscription = ({ isOpen, onClose, onCloseModalInvesmentInfo }: Props) => {
    return (
        <CustomModal
            onClose={onClose}
            open={isOpen}>
            <div className='flex flex-col items-center gap-4 text-blue-400 mt-8'>
                <p className='text-center text-xl font-semibold w-full'>
                    Motivo de devolución para la solicitud de inversión
                </p>
                <FormReturnSubscription onClose={onClose} isOpen={isOpen} onCloseModalInvesmentInfo={onCloseModalInvesmentInfo} />
            </div>
        </CustomModal>
    )
}
