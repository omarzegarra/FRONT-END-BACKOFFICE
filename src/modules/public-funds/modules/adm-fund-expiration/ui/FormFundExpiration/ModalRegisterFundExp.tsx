import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalRegisterFundExp } from "./useModalRegisterFundExp";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomInput } from "modules/public-funds/modules/simulator/atoms/CustomInput";
import { formatNumberSigns } from "modules/public-funds/utils/formatUtils";
import { CustomDatePickerClearable } from "modules/public-funds/atoms/CustomDatePickerClearable";
import { IFundExpConfigDto } from "../../interfaces/fund-expiration.interface";

interface IModalFundExpForm {
    isOpen: boolean;
    onClose: () => void;
    fundExpConfig: IFundExpConfigDto;
}

export const ModalRegisterFundExp = ({
    isOpen,
    onClose,
    fundExpConfig
}: IModalFundExpForm) => {
    console.log("fundExpConfig", fundExpConfig);

    const {
        control,
        isValid,
        errors,
        handleSubmit,
        listCatalog,
        isFetchingListCatalog,
        listNonWorkingDays, isFetchingListNonWorkDays
    } = useModalRegisterFundExp(fundExpConfig);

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
                        {!!fundExpConfig.fondoConfigId ? "Actualizar" : "Registrar"} Configuración
                    </h3>
                </div>
                <div className="flex items-center mb-[20px]">
                    <h1 className="font-normal text-[10px] text-blue-400 lg:text-[20px]">
                        {fundExpConfig.nomFondo}
                    </h1>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-[15px] gap-x-5">

                    <CustomSearchInput
                        control={control}
                        label="Proceso"
                        name="proceso"
                        width="100%"
                        options={listCatalog}
                        loading={isFetchingListCatalog}
                        variant="secondary"
                        hasInfoMessage
                        infoMessage={errors.proceso?.message}
                    />

                    <CustomDatePickerClearable
                        name='fechaInicio'
                        label='Fecha de Inicio'
                        control={control}
                        width='100%'
                        floatingLabelText={false}
                        errorMessage={errors.fechaInicio?.message}
                        hasValidation
                        clearable
                        highlightDates={listNonWorkingDays}
                        isLoading={isFetchingListNonWorkDays}
                    />

                    <CustomDatePickerClearable
                        name='fechaFin'
                        label='Fecha de Fin'
                        control={control}
                        width='100%'
                        floatingLabelText={false}
                        errorMessage={errors.fechaFin?.message}
                        hasValidation
                        clearable
                        highlightDates={listNonWorkingDays}
                        isLoading={isFetchingListNonWorkDays}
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