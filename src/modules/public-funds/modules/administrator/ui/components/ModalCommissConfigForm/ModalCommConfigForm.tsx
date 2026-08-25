import { CustomModal } from '@ui/CustomModal/CustomModal';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomInput } from 'modules/public-funds/modules/simulator/atoms/CustomInput';
import { formatNumber, formatNumberDecimal, formatNumberSigns, formatObjToOptionsSelect } from 'modules/public-funds/modules/simulator/utils/formatUtils';
import { CustomModalConfirmation } from '@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation';
import { useModalCommConfigForm } from './useModalCommConfigForm';


interface IModalCommConfigForm {
    isOpen: boolean;
    onClose: () => void;
}

export const ModalCommConfigForm = ({
    isOpen,
    onClose,
}: IModalCommConfigForm) => {

    const {
        control,
        onBlurFundField,
        errors, isValid,
        isFetchingF86ConfigFund,
        isFetchingCommConfigFund,
        handleSubmit,
        onConfirmAction,
        onCloseConfirm,
        modalMethods,
        commConfigFundRequest
    } = useModalCommConfigForm();

    return (
        <CustomModal
            onClose={onClose}
            open={isOpen}
            width='1000px'
        >
            <form
                onSubmit={handleSubmit}
                className='px-4 py-4'>

                <h3 className='font-bold text-[20px] text-blue-400 lg:text-[32px] mb-[20px]'>
                    {!!commConfigFundRequest
                        ? 'Editar Registro'
                        : 'Agregar Registro'
                    }

                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-[15px] gap-x-5">
                    <CustomInput
                        width="100%"
                        name="invFundCode"
                        control={control}
                        label="Código de Fondo"
                        placeholder="Digite código de fondo"
                        type="string"
                        errorMessage={errors.invFundCode?.message}
                        hasValidation
                        onChange={formatNumber}
                        onBlur={onBlurFundField}
                        disabled={!!commConfigFundRequest ? true : false}
                        variant='secondary'
                        isLoading={isFetchingCommConfigFund}
                    />
                    <CustomInput
                        width="100%"
                        name="invFundName"
                        control={control}
                        label="Nombre de Fondo"
                        backgroundColor='#F5F5F5'
                        variant='secondary'
                        isLoading={isFetchingF86ConfigFund}
                        disabled
                    />

                    <div className="grid grid-cols-2 gap-x-3">
                        <CustomInput
                            name="factorTcBVL"
                            width="100%"
                            onChange={formatNumberDecimal}
                            control={control}
                            label="Tipo de Cambio BVL - Factor"
                            variant='secondary'
                        />

                        <CustomInput
                            name="valorTcBVL"
                            width="100%"
                            onChange={formatNumberSigns}
                            control={control}
                            label="Tipo de Cambio BVL - Valor Fijo"
                            variant='secondary'
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-x-3">
                        <CustomInput
                            name="factorCommSAB"
                            width="100%"
                            onChange={formatNumberDecimal}
                            control={control}
                            label="Comisión SAB - Factor"
                            variant='secondary'
                        />

                        <CustomInput
                            name="valorCommSAB"
                            width="100%"
                            onChange={formatNumberSigns}
                            control={control}
                            label="Comisión SAB - Valor Fijo"
                            variant='secondary'
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-x-3">
                        <CustomInput
                            name="factorEmiPoliza"
                            width="100%"
                            onChange={formatNumberDecimal}
                            control={control}
                            label="Emisión Póliza - Factor"
                            variant='secondary'
                        />

                        <CustomInput
                            name="valorEmiPoliza"
                            width="100%"
                            onChange={formatNumberSigns}
                            control={control}
                            label="Emisión Póliza - Valor Fijo"
                            variant='secondary'
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-x-3">
                        <CustomInput
                            name="factorConasev"
                            width="100%"
                            onChange={formatNumberDecimal}
                            control={control}
                            label="Arancel CONASEV - Factor"
                            variant='secondary'
                        />

                        <CustomInput
                            name="valorConasev"
                            width="100%"
                            onChange={formatNumberSigns}
                            control={control}
                            label="Arancel CONASEV - Valor Fijo"
                            variant='secondary'
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-x-3">
                        <CustomInput
                            name="factorCommBvl"
                            width="100%"
                            onChange={formatNumberDecimal}
                            control={control}
                            label="Comisión BVL - Factor"
                            variant='secondary'
                        />

                        <CustomInput
                            name="valorCommBvl"
                            width="100%"
                            onChange={formatNumberSigns}
                            control={control}
                            label="Comisión BVL - Valor Fijo"
                            variant='secondary'
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-x-3">
                        <CustomInput
                            name="factorCavali"
                            width="100%"
                            onChange={formatNumberDecimal}
                            control={control}
                            label="Comisión CAVALI - Factor"
                            variant='secondary'
                        />

                        <CustomInput
                            name="valorCavali"
                            width="100%"
                            onChange={formatNumberSigns}
                            control={control}
                            label="Comisión CAVALI - Valor Fijo"
                            variant='secondary'
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-x-3">
                        <CustomInput
                            name="factorFondoLiq"
                            width="100%"
                            onChange={formatNumberDecimal}
                            control={control}
                            label="Fondo Liquidación - Factor"
                            variant='secondary'
                        />

                        <CustomInput
                            name="valorFondoLiq"
                            width="100%"
                            onChange={formatNumberSigns}
                            control={control}
                            label="Fondo Liquidación - Valor Fijo"
                            variant='secondary'
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-x-3">
                        <CustomInput
                            name="factorFondoGarnt"
                            width="100%"
                            onChange={formatNumberDecimal}
                            control={control}
                            label="Fondo Garantía - Factor"
                            variant='secondary'
                        />

                        <CustomInput
                            name="valorFondoGarnt"
                            width="100%"
                            onChange={formatNumberSigns}
                            control={control}
                            label="Fondo Garantía - Valor Fijo"
                            variant='secondary'
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-x-3">
                        <CustomInput
                            name="factorIgvComm"
                            width="100%"
                            onChange={formatNumberDecimal}
                            control={control}
                            label="IGV Comisiones - Factor"
                            variant='secondary'
                        />

                        <CustomInput
                            name="valorIgvComm"
                            width="100%"
                            onChange={formatNumberSigns}
                            control={control}
                            label="IGV Comisiones - Valor Fijo"
                            variant='secondary'
                        />
                    </div>

                </div>
                <div
                    className={`grid grid-cols-1 gap-y-[10px] gap-x-5 mt-[30px] sm:grid-cols-2`}
                >
                    <CustomButton
                        type="button"
                        variant="outline"
                        onClick={onClose}
                    >
                        Cancelar
                    </CustomButton>
                    <CustomButton
                        type="submit"
                        disabled={!isValid}
                    >
                        {!!commConfigFundRequest
                            ? 'Actualizar'
                            : 'Guardar'
                        }
                    </CustomButton>
                </div>
            </form>

            <CustomModalConfirmation
                onClose={onCloseConfirm}
                open={modalMethods.open}
                onConfirm={onConfirmAction}
                title='Confirmar Registro'
                content='¿Está seguro que desea grabar el registro?'
                question=''
            />

        </CustomModal>
    );
};
