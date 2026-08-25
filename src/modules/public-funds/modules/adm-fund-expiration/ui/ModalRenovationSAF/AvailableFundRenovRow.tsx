import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell"
import { IAvailableFundRenovResponse } from "../../interfaces/fund-expiration.interface"
import { PencilEditIcon, TrashIcon } from "@global/icons"
import { useModal } from "@global/hooks/useModal"
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation"
import { useDeleteAvailableRenovFund } from "../../hooks/useDeleteAvailableRenovFund"

interface AvailableFundExpProps {
    availableFundExp: IAvailableFundRenovResponse,
    handleOpenEditForm: (formValue: IAvailableFundRenovResponse) => void
}

export const AvailableFundRenovRow = ({ availableFundExp, handleOpenEditForm }: AvailableFundExpProps) => {

    const modalMethods = useModal()

    const { deleteAvailableRnvFundAsync } = useDeleteAvailableRenovFund()

    const onConfirmAction = () => {
        let deleteRequest = {
            fundDecisionId: Number(availableFundExp.fundDecisionId),
            renovFundConfigId: availableFundExp.id
        }

        deleteAvailableRnvFundAsync(deleteRequest)
        modalMethods.closeModal()
    }

    return (

        <>
            <>
                <CustomTableCell
                    width='240px'
                    align='center'>
                    {availableFundExp.availableFundName}
                </CustomTableCell>
                <CustomTableCell
                    width='90px'
                    align='center'>
                    {availableFundExp.investmentDate}
                </CustomTableCell>
                <CustomTableCell
                    width='100px'
                    align='center'>
                    {availableFundExp.valueQuote}
                </CustomTableCell>
                <CustomTableCell
                    width='140px'
                    align='center'>
                    {availableFundExp.distributorIds.length}
                </CustomTableCell>
                <CustomTableCell
                    width='150px'
                    align='center'>
                    {availableFundExp.bankAccountNumber}
                </CustomTableCell>
                <CustomTableCell
                    width='180px'
                    align='center'>
                    {availableFundExp.bankName}
                </CustomTableCell>

                <CustomTableCell width="100px" align="center">
                    <div className="flex items-center justify-center gap-5">
                        <button type="button"
                            onClick={() => handleOpenEditForm(availableFundExp)}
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
                title="Eliminar Fondo Disponible"
                content={"¿Estás seguro que deseas eliminar el fondo disponible " + availableFundExp.availableFundName + "?"}
                question=''
            />

        </>
    )
}