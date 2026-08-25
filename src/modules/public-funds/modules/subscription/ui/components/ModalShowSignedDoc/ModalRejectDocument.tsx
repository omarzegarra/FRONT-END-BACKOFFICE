import { CustomModal } from "@ui/CustomModal/CustomModal";
import { FormRejectDocument } from "./FormRejectDocument";

interface Props {
    onClose: () => void;
    isOpen: boolean;
    onCloseParent: () => void;

}

export const ModalRejectDocument = ({ isOpen, onClose, onCloseParent }: Props) => {
    return (
        <CustomModal
            onClose={onClose}
            open={isOpen}>
            <div className='flex flex-col items-center gap-4 text-blue-400 mt-8'>
                <p className='text-center text-xl font-semibold w-full'>
                    Motivo de devolución para la solicitud de suscripción
                </p>
                <FormRejectDocument onClose={onClose} isOpen={isOpen} onCloseParent={onCloseParent} />
            </div>
        </CustomModal>
    )
}
