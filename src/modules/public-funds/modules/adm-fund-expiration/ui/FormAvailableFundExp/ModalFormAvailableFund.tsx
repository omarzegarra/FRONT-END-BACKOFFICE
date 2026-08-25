import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalFormAvailableFund } from "./useModalFormAvailableFund";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomInput } from "modules/public-funds/modules/simulator/atoms/CustomInput";
import { CustomDatePickerClearable } from "modules/public-funds/atoms/CustomDatePickerClearable";
import { IAvailableFundRenovResponse, IFundExpConfigDto } from "../../interfaces/fund-expiration.interface";
import { Typography } from "@mui/material";
import { CustomMultipleSelect } from "@ui/Atoms/CustomMultipleSelect/CustomMultipleSelect";
import { formatListOptionsAgtCol } from "modules/public-funds/modules/administrator/adapter/setup-fund.adapter";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";

interface IModalAvailableFundForm {
    isOpen: boolean;
    onClose: () => void;
    fundDecisionId: number;
    fundExpConfig: IFundExpConfigDto;
    availableFund: IAvailableFundRenovResponse;
}

export const ModalFormAvailableFund = ({
    isOpen,
    onClose,
    fundDecisionId,
    fundExpConfig,
    availableFund
}: IModalAvailableFundForm) => {

    const {
        control,
        isValid,
        errors,
        handleSubmit,
        colocAgents, isFetchingColocAgents,
        listAvailableFunds, isFetchingListAvailableFunds,
        listAccountsByFund, isFetchingListAccountsByFund,
        isFetchingQuoteValue
    } = useModalFormAvailableFund(availableFund, fundDecisionId);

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
                        {!!availableFund ? "Editar Fondo Disponible" : "Agregar Fondo Disponible"}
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
                        label="Fondo Disponible"
                        name="availableFund"
                        width="100%"
                        options={listAvailableFunds}
                        loading={isFetchingListAvailableFunds}
                        variant="secondary"
                    />

                    <CustomDatePickerClearable
                        width="100%"
                        name="invesmentDate"
                        control={control}
                        label="Fecha de Inversión"
                        floatingLabelText={false}
                        clearable
                    />

                    <CustomInput
                        width="100%"
                        name="valueQuote"
                        control={control}
                        label="Valor Cuota"
                        variant='secondary'
                        isLoading={isFetchingQuoteValue}
                        disabled
                    />

                    <CustomSelectForms
                        control={control}
                        label="Cuenta Bancaria"
                        name="account"
                        width="100%"
                        options={listAccountsByFund}
                        isLoading={isFetchingListAccountsByFund}
                        variant="secondary"

                    //                        hasInfoMessage
                    //                        infoMessage={errors.proceso?.message}
                    />

                    <div className="grid grid-cols-1 sm:col-span-2 gap-y-[1px] gap-x-5">
                        <Typography component="label" variant="secondaryLabel">
                            Distribuidores
                        </Typography>
                        <CustomMultipleSelect
                            name="distributors"
                            placeholder='--Seleccione--'
                            control={control}
                            items={formatListOptionsAgtCol(colocAgents)}
                            isMultiSelect={true}
                            height='h-[100px]'
                            hasSelectAll={true}
                            isLoading={isFetchingColocAgents}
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
                        Guardar
                    </CustomButton>
                </div>
            </form>

        </CustomModal>
    )
}