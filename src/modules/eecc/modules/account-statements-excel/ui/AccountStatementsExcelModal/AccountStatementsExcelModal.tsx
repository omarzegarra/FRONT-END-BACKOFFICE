import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomModal } from '@ui/CustomModal/CustomModal';

interface IAccountStatementsExcelModalProps {
    onClose: () => void;
    onSubmit: () => void;
    open: boolean;
}

export const AccountStatementsExcelModal = ({
    onClose,
    onSubmit,
    open,
}: IAccountStatementsExcelModalProps) => {
    return (
        <CustomModal
            open={open}
            onClose={onClose}
            width='400px'>
            <div className='flex items-center flex-col gap-8 text-[#14205B] pt-10'>
                <div className='space-y-4'>
                    <h2 className='text-2xl sm:text-3xl font-medium text-center'>
                        Generación de Estado de Cuenta en formato excel
                    </h2>
                    <p className='text-center text-base sm:text-lg'>
                        ¿Está seguro que desea generar el siguiente Estado de Cuenta en formato excel?
                    </p>
                </div>

                <div className='space-y-2 w-full'>
                    <CustomButton
                        className='w-full'
                        onClick={onSubmit}>
                        Continuar
                    </CustomButton>
                    <CustomButton
                        variant='link-sencondary'
                        className='w-full'
                        onClick={onClose}>
                        Cancelar
                    </CustomButton>
                </div>
            </div>
        </CustomModal>
    );
};
