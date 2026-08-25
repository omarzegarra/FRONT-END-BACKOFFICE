import { WarningIcon } from '@global/icons';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { usePuntosAgendaContext } from '../../provider/PuntosAgendaProvider';
import { useModalDeletePuntoAgenda } from './useModalDeletePuntoAgenda';


export const ModalDeletePuntoAgenda = () => {
    const { modalDeletePuntoAgenda: { open, closeModal }, selectedPuntoAgendaId } = usePuntosAgendaContext();
    
    const { onSubmit } = useModalDeletePuntoAgenda(selectedPuntoAgendaId);

    return (
        <CustomModal
            onClose={closeModal}
            open={open}>
            <div className='flex flex-col items-center gap-4 text-blue-400 mt-8'>
                <WarningIcon className='text-6xl' />
                <h3 className='font-bold text-xl text-center'>
                    ¿Estás seguro de que deseas eliminar el punto de agenda?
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
                        onClick={closeModal}>
                        Cancelar
                    </CustomButton>
                    <CustomButton
                        type='button'
                        variant='primary'
                        className='w-full'
                        sizes='md'
                        onClick={onSubmit}>
                        ¡Sí, elimínalo!
                    </CustomButton>
                </div>
            </div>
        </CustomModal>
    );
};
