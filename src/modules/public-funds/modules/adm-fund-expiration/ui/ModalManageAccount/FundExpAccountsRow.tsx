import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell"
import { IFundExpAccountsResponse } from "../../interfaces/fund-expiration.interface"
import { PencilEditIcon, TrashIcon } from "@global/icons"
import { BENEFICIARY_TYPE_FUND, CURRENCY_FUNDS } from "modules/public-funds/const"
import { useFundExpirationContext } from "../../provider/FundExpirationProvider"
import { useModal } from "@global/hooks/useModal"
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation"
import { useDeleteAccountFundExp } from "../../hooks/useDeleteAccountFundExp"

interface FundExpAccountsProps {
    fundExpAccountConfig: IFundExpAccountsResponse
}

export const FundExpAccountsRow = ({ fundExpAccountConfig }: FundExpAccountsProps) => {

    const { openModalAccFundExpForm } = useFundExpirationContext()
    const modalMethods = useModal()
    const { deleteAccountFundExpAsync } = useDeleteAccountFundExp()

    const onConfirmAction = () => {
        deleteAccountFundExpAsync(fundExpAccountConfig.id)
        modalMethods.closeModal()
    }

    return (

        <>
            <>
                <CustomTableCell
                    width='200px'
                    align='center'>
                    {fundExpAccountConfig.alias}
                </CustomTableCell>
                <CustomTableCell
                    width='200px'
                    align='center'>
                    {fundExpAccountConfig.accountHolderName}
                </CustomTableCell>
                <CustomTableCell
                    width='150px'
                    align='center'>
                    {fundExpAccountConfig.ruc}
                </CustomTableCell>
                <CustomTableCell
                    width='120px'
                    align='center'>
                    {
                        !!fundExpAccountConfig.currencyId
                            ? CURRENCY_FUNDS.filter(
                                o => o.value === String(fundExpAccountConfig.currencyId)
                            )[0].label
                            : ""
                    }
                </CustomTableCell>
                <CustomTableCell
                    width='150px'
                    align='center'>
                    {fundExpAccountConfig.bankName}
                </CustomTableCell>
                <CustomTableCell
                    width='150px'
                    align='center'>
                    {fundExpAccountConfig.accountNumber}
                </CustomTableCell>
                <CustomTableCell
                    width='150px'
                    align='center'>
                    {fundExpAccountConfig.cci}
                </CustomTableCell>

                <CustomTableCell width="150px" align="center">
                    {
                        !!fundExpAccountConfig.sabIntermediation
                            ? Object.values(BENEFICIARY_TYPE_FUND).filter(
                                o => o.value === fundExpAccountConfig.sabIntermediation
                            )[0].label
                            : ""
                    }
                </CustomTableCell>
                <CustomTableCell
                    width='150px'
                    align='center'>
                    {fundExpAccountConfig.accountTypeDescriptionLong}
                </CustomTableCell>

                <CustomTableCell width="180px" align="center">
                    <div className="flex items-center justify-center gap-5">
                        <button type="button"
                            onClick={() => openModalAccFundExpForm(fundExpAccountConfig)}
                        >
                            <span>
                                <PencilEditIcon color="primary" />
                            </span>
                        </button>

                        <button type="button"
                            onClick={modalMethods.openModal}
                        >
                            <span>
                                <TrashIcon color="error" />
                            </span>
                        </button>
                    </div>
                </CustomTableCell>

            </>

            <CustomModalConfirmation
                onClose={modalMethods.closeModal}
                open={modalMethods.open}
                onConfirm={onConfirmAction}
                title="Eliminar Config. Cuenta"
                content={"¿Estás seguro que deseas eliminar la configuración de la cuenta " + fundExpAccountConfig.alias + "?"}
                question=''
            />

        </>
    )
}