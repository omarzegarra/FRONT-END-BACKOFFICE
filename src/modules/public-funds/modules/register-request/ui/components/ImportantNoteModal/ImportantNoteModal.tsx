import { WarningIcon } from "@global/icons";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomModal } from "@ui/CustomModal/CustomModal";

interface IModalImportantNoteProps {
    isOpen: boolean;
    onClose: () => void;
}

export const ImportantNoteModal = ({ isOpen, onClose }: IModalImportantNoteProps) => {
    return (
        <CustomModal
            onClose={onClose}
            open={isOpen}>
            <div className='flex flex-col items-center gap-4 text-blue-400 mt-8'>
                <WarningIcon sx={{ width: 60, height: 60 }} />
                <h3 className='font-bold text-xl text-center'>
                    Nota importante
                </h3>
                <p className='text-center text-base'>
                    La disponibilidad de cuotas hasta este momento es preliminar, solo cuando se confirme la solicitud, tendrá la seguridad de la reserva de las cuotas para su inversión.
                </p>
                <div className='grid grid-cols-1 w-full gap-4 mt-4'>
                    <CustomButton
                        type='button'
                        className='w-full'
                        sizes='md'
                        onClick={onClose}>
                        Aceptar
                    </CustomButton>
                </div>
            </div>
        </CustomModal>
    )
}
