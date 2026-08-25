import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useGetDataSubscription } from '../../../hooks/useGetDataSubscription';
import { AddDepositForm } from '../AddDepositForm/AddDepositForm';
import { Skeleton } from '@mui/material';
import { currencyFormat } from '@global/utils/currencyFormat';
import { useParams } from 'next/navigation';

interface IModalAddDepositProps {
    isOpen: boolean;
    onClose: () => void;
}

export const ModalAddDeposit = ({
    isOpen,
    onClose,
}: IModalAddDepositProps) => {
    const { dataSubscription, isFetchingDataSubscription } = useGetDataSubscription();
    const { id: codRegistro } = useParams<{ id: string }>();
    
    return (
        <CustomModal
            onClose={onClose}
            open={isOpen}>
            <div className='flex flex-col gap-4 text-blue-400 mt-8 px-4'>
                <h3 className='font-bold text-xl text-center'>
                    Registro de depósitos de solicitud N° : {codRegistro}
                </h3>
                {
                    (isFetchingDataSubscription) ? (
                        <div className='w-full'>
                            <Skeleton
                                variant='rectangular'
                                height={300}
                                width={"full"}
                            />
                        </div>
                    ) : (
                        <>
                            <p className='text-sm text-left grid grid-cols-2 gap-x-4 gap-y-2 w-full'>
                                <span>Importe de la solicitud:</span><span>{currencyFormat(Number(dataSubscription.importeSolicitud[0]))}</span>
                                <span>Suma de depósitos:</span> <span>{currencyFormat(Number(dataSubscription.sumaDepositos))}</span>
                            </p>
                            <AddDepositForm onClose={onClose} dataSubscription={dataSubscription}/>
                        </>
                    )
                }

            </div>
        </CustomModal>
    );
};
