import { WarningIcon } from '@global/icons';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { useModalCancelRequest } from './useModalCancelRequest';

interface IModalCancelRequestProps {
    isOpen: boolean;
    onClose: () => void;
}

export const ModalCancelRequest = ({
    isOpen,
    onClose,
}: IModalCancelRequestProps) => {
    const { onSubmit } = useModalCancelRequest(onClose);

    return (
        <CustomModal
            onClose={onClose}
            open={isOpen}>
            <div className='flex flex-col items-center gap-4 text-blue-400 mt-8'>
                <WarningIcon className='text-6xl' />
                <h3 className='font-bold text-xl text-center'>
                    ¿Estás seguro de que deseas anular la <br /> solicitud de inversión?
                </h3>
                <p className='text-center text-base'>
                    Esta acción no se puede revertir. 
                </p>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mt-4'>
                    <CustomButton
                        type='button'
                        variant='outline'
                        className='w-full'
                        sizes='md'
                        onClick={onClose}>
                        Cancelar
                    </CustomButton>
                    <CustomButton
                        type='button'
                        variant='primary'
                        className='w-full'
                        sizes='md'
                        onClick={onSubmit}>
                        Anular Orden
                    </CustomButton>
                </div>
            </div>
        </CustomModal>
    );
};
