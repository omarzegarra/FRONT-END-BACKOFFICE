'use client';
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomDatePickerClearable } from "modules/public-funds/atoms/CustomDatePickerClearable";
import { IFundExpConfigDto } from "../../interfaces/fund-expiration.interface";
import { useModalAdditionalConfigFundExp } from "./useModalAdditionalConfigFundExp";

interface IModalAdditionalConfigProps {
    isOpen: boolean;
    onClose: () => void;
    fundExpConfig: IFundExpConfigDto;
}

export const ModalAdditionalConfigFundExp = ({
    isOpen,
    onClose,
    fundExpConfig,
}: IModalAdditionalConfigProps) => {

    const { control, errors, isValid, handleSubmit, isFetchingQuoteValue } = useModalAdditionalConfigFundExp(fundExpConfig, onClose);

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
                        Config. Adicionales
                    </h3>
                </div>
                <div className="flex items-center mb-[20px]">
                    <h1 className="font-normal text-[10px] text-blue-400 lg:text-[20px]">
                        {fundExpConfig.nomFondo}
                    </h1>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-[15px] gap-x-5">

                    <CustomDatePickerClearable
                        name='investmentDate'
                        label='Fecha de Inversión'
                        control={control}
                        width='100%'
                        floatingLabelText={false}
                        clearable
                    />

                    <CustomInput
                        width="100%"
                        name="quoteValue"
                        control={control}
                        label="Valor Cuota"
                        variant='secondary'
                        disabled
                        isLoading={isFetchingQuoteValue}
                    />

                </div>

                <div className='grid grid-cols-1 gap-y-[10px] gap-x-5 mt-[30px] sm:grid-cols-2'>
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
    );
};
