import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalFormRenov3420 } from "./useModalFormRenov3420";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomInput } from "modules/public-funds/modules/simulator/atoms/CustomInput";
import { IFundExpConfigDto } from "../../interfaces/fund-expiration.interface";
import { CURRENCY_FUNDS } from "modules/public-funds/const";

interface IModalProps {
    isOpen: boolean;
    onClose: () => void;
    fundDecisionId: number;
    fundExpConfig: IFundExpConfigDto;
}

export const ModalFormRenov3420 = ({
    isOpen,
    onClose,
    fundDecisionId,
    fundExpConfig
}: IModalProps) => {

    const {
        control,
        isValid,
        errors,
        handleSubmit,
        listAccountsFundExp, isFetchingListAccountsFundExp,
        listBanksFund, isFetchingListBanksFund, handleOnSelect
    } = useModalFormRenov3420(fundDecisionId);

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
                        Renovación 3420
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
                        label="Nombre de Cuenta"
                        name="account"
                        width="100%"
                        options={listAccountsFundExp}
                        loading={isFetchingListAccountsFundExp}
                        variant="secondary"
                        onSelect={handleOnSelect}
                    />

                    <CustomInput
                        width="100%"
                        name="titular"
                        control={control}
                        label="Titular"
                        variant='secondary'
                        errorMessage={errors.titular?.message}
                        hasValidation
                        disabled
                    />

                    <CustomInput
                        width="100%"
                        name="ruc"
                        control={control}
                        label="RUC"
                        variant='secondary'
                        errorMessage={errors.ruc?.message}
                        hasValidation
                        disabled
                    />

                    <CustomSearchInput
                        control={control}
                        label="Banco"
                        name="banco"
                        width="100%"
                        options={listBanksFund}
                        loading={isFetchingListBanksFund}
                        variant="secondary"
                        disabled
                    />

                    <CustomSearchInput
                        control={control}
                        label="Moneda"
                        name="moneda"
                        width="100%"
                        options={CURRENCY_FUNDS}
                        variant="secondary"
                        disabled
                    />

                    <CustomInput
                        width="100%"
                        name="nroCuenta"
                        control={control}
                        label="Nro. de Cuenta"
                        variant='secondary'
                        disabled
                    />

                    <CustomInput
                        width="100%"
                        name="nroCci"
                        control={control}
                        label="Nro. CCI"
                        variant='secondary'
                        disabled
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