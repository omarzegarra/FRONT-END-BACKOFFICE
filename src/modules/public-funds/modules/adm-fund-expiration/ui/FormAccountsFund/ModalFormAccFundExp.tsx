import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalFormAccFundExp } from "./useModalFormAccFundExp";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomInput } from "modules/public-funds/modules/simulator/atoms/CustomInput";
import { BENEFICIARY_TYPE_FUND, CURRENCY_FUNDS } from "modules/public-funds/const";
import { IFundExpAccountsResponse } from "../../interfaces/fund-expiration.interface";

interface IModalAccountFundExpForm {
    isOpen: boolean;
    onClose: () => void;
    selectedRow ?: IFundExpAccountsResponse;
}

export const ModalFormAccFundExp = ({
    isOpen,
    onClose,
    selectedRow,
}: IModalAccountFundExpForm) => {

    const {
        control,
        isValid,
        errors,
        handleSubmit,
        listBanksFund, isFetchingListBanksFund,
        listAccountTypes, isFetchingAccountTypes
    } = useModalFormAccFundExp(selectedRow);

    return (
        <CustomModal
            onClose={onClose}
            open={isOpen}
            width='800px'
        >
            <form
                onSubmit={handleSubmit}
                className='px-4 py-4'>

                <div className="flex items-center mb-3">
                    <h3 className="font-bold text-[20px] text-blue-400 lg:text-[32px]">
                        {!!selectedRow ? "Actualizar Cuenta Bancaria" : "Nueva Cuenta Bancaria"}
                    </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-[15px] gap-x-5">

                    <CustomInput
                        width="100%"
                        name="alias"
                        control={control}
                        label="Nombre Asignado"
                        variant='secondary'
                        errorMessage={errors.alias?.message}
                        hasValidation
                    />

                    <CustomInput
                        width="100%"
                        name="titular"
                        control={control}
                        label="Nombre Titular"
                        variant='secondary'
                        //onChange={formatNumberSigns}
                        errorMessage={errors.titular?.message}
                        hasValidation
                    />

                    <CustomInput
                        width="100%"
                        name="ruc"
                        control={control}
                        label="RUC"
                        variant='secondary'
                        //onChange={formatNumberSigns}
                        errorMessage={errors.ruc?.message}
                        hasValidation
                    />

                    <CustomSearchInput
                        control={control}
                        label="Banco"
                        name="banco"
                        width="100%"
                        options={listBanksFund}
                        loading={isFetchingListBanksFund}
                        variant="secondary"
                        hasInfoMessage
                        infoMessage={errors.banco?.message}
                    />

                    <CustomSearchInput
                        control={control}
                        label="Moneda"
                        name="moneda"
                        width="100%"
                        options={CURRENCY_FUNDS}
                        //loading={isFetchingListCatalog}
                        variant="secondary"
                        hasInfoMessage
                        infoMessage={errors.moneda?.message}
                    />

                    <CustomInput
                        width="100%"
                        name="nroCuenta"
                        control={control}
                        label="Nro. de Cuenta"
                        variant='secondary'
                        //onChange={formatNumberSigns}
                        errorMessage={errors.nroCuenta?.message}
                        hasValidation
                    />

                    <CustomInput
                        width="100%"
                        name="nroCci"
                        control={control}
                        label="Nro. CCI"
                        variant='secondary'
                        //onChange={formatNumberSigns}
                        errorMessage={errors.nroCci?.message}
                        hasValidation
                    />

                    <CustomSearchInput
                        control={control}
                        label="Beneficiario"
                        name="beneficiary"
                        width="100%"
                        options={Object.values(BENEFICIARY_TYPE_FUND)}
                        //loading={isFetchingListCatalog}
                        variant="secondary"
                        hasInfoMessage
                        infoMessage={errors.beneficiary?.message}
                    />

                    <CustomSearchInput
                        control={control}
                        label="Tipo de Cuenta"
                        name="accountType"
                        width="100%"
                        options={listAccountTypes}
                        loading={isFetchingAccountTypes}
                        variant="secondary"
                        hasInfoMessage
                        infoMessage={errors.accountType?.message}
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