import { CustomModal } from "@ui/CustomModal/CustomModal";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomInput } from "modules/public-funds/modules/simulator/atoms/CustomInput";
import { formatDecimalNumber, formatNumber, formatNumberSigns } from "modules/public-funds/utils/formatUtils";
import { CustomDatePickerClearable } from "modules/public-funds/atoms/CustomDatePickerClearable";
import { IFundExpMainConfigDto } from "../../interfaces/fund-expiration.interface";
import { useModalFormFundExpMain } from "./useModalFormFundExpMain";

interface IModalFundExpForm {
    isOpen: boolean;
    onClose: () => void;
    fundExpMainConfigDto: IFundExpMainConfigDto;
}

export const ModalFormFundExpMain = ({
    isOpen,
    onClose,
    fundExpMainConfigDto
}: IModalFundExpForm) => {

    const {
        control,
        isValid,
        errors,
        handleSubmit,
        listNonWorkingDays, isFetchingListNonWorkDays
    } = useModalFormFundExpMain(fundExpMainConfigDto);

    return (
        <CustomModal
            onClose={onClose}
            open={isOpen}
            width='800px'
        >
            <form
                onSubmit={handleSubmit}
                className='px-4 py-4'>

                <div className="flex items-center">
                    <h3 className="font-bold text-[20px] text-blue-400 lg:text-[32px]">
                        {!!fundExpMainConfigDto.fundProcessId ? "Actualizar" : "Registrar"} Configuración
                    </h3>
                </div>
                <div className="flex items-center mb-[20px]">
                    <h1 className="font-normal text-[10px] text-blue-400 lg:text-[20px]">
                        {fundExpMainConfigDto.fundName}
                    </h1>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-[15px] gap-x-5">

                    <CustomInput
                        control={control}
                        label="Tasa"
                        name="rate"
                        width="100%"
                        variant="secondary"
                        onChange={(val) => formatDecimalNumber(val,2)}
                        hasValidation
                        errorMessage={errors.rate?.message}
                    />

                    <CustomInput
                        control={control}
                        label="Plazo (Años)"
                        name="term"
                        width="100%"
                        variant="secondary"
                        onChange={formatNumber}
                        hasValidation
                        errorMessage={errors.term?.message}
                    />

                    <CustomInput
                        width="100%"
                        name="expirationQuote"
                        control={control}
                        label="Valor Cuota Vencimiento"
                        variant='secondary'
                        onChange={formatNumberSigns}
                        errorMessage={errors.expirationQuote?.message}
                        hasValidation
                    />

                    <CustomDatePickerClearable
                        name='paymentDate'
                        label='Fecha de Pago'
                        control={control}
                        width='100%'
                        floatingLabelText={false}
                        errorMessage={errors.paymentDate?.message}
                        hasValidation
                        clearable
                        highlightDates={listNonWorkingDays}
                        isLoading={isFetchingListNonWorkDays}
                    />

                    <CustomDatePickerClearable
                        name='expirationDate'
                        label='Fecha de Vencimiento'
                        control={control}
                        width='100%'
                        floatingLabelText={false}
                        errorMessage={errors.expirationDate?.message}
                        hasValidation
                        clearable
                    />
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
                        Guardar
                    </CustomButton>
                </div>
            </form>

        </CustomModal>
    )
}