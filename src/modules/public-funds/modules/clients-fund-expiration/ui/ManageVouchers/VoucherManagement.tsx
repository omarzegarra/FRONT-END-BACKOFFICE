import { IconButton, TableRow } from "@mui/material"
import { formatCurrencyInput } from "modules/public-funds/utils/formatUtils"
import { EyeFillIcon, TrashIcon } from "@global/icons"
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer"
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead"
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell"
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody"
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton"
import { CustomModal } from "@ui/CustomModal/CustomModal"
import { RegisterFormDeposit } from "./RegisterFormDeposit"
import { useVoucherManagement } from "./useVoucherManagement"
import { CURRENCY_SYMBOL, HEADER_COLUMNS_VOUCHERS } from "../../const"
import { DownloadIcon } from "@global/icons/DownloadIcon"
import { useModal } from "@global/hooks/useModal"
import { ModalPreviewDeposit } from "./ModalPreviewDeposit"
import { useState } from "react"
import { IVoucherResponse } from "../../interfaces/client-fundexp.interface"

interface IVoucherManagementProps {
    increaseAmount: number
    currencyId: string
    fundCode: number
    updateValidationStatus: (errorType: string, newStatus: boolean, message?: string) => void
    viewMode?: boolean
}

export const VoucherManagement = ({ increaseAmount, currencyId, fundCode, updateValidationStatus, viewMode = false }: IVoucherManagementProps) => {


    const {
        formMethods,
        onSubmit,
        listAccountsByFund, isFetchingListAccountsByFund,
        listDepositFormTypes, isFetchingDepositFormTypes,
        listDeposits,
        parentRef,
        virtualizer,
        handleDeleteDeposit,
        handleDownloadVoucher,
        modalMethods,
        handleAddDeposit,
        registerTotalAmount,
        selectedClientFundExp,
        remainingAmount,
        isValidOperationNumVoucher,
        isFetchingValidateOperationNumVoucher
    } = useVoucherManagement(fundCode, increaseAmount, updateValidationStatus)

    const modalShowDepositDoc = useModal();
    const [depositRow, setDepositRow] = useState<IVoucherResponse>(null);

    return (
        <div className="space-y-3 border border-gray-100 rounded-lg p-4">
            <div className="flex items-center justify-between gap-4">
                <div>
                    <p className="text-lg font-medium text-[#14205B]">Registro de vouchers</p>
                    <p className="text-xs text-gray-400">Sustenta el importe de incremento con vouchers</p>
                </div>
                <div>
                    <CustomButton
                        type="button"
                        variant="primary"
                        sizes="sm"
                        disabled={viewMode}
                        //className="shrink-0 bg-[#1D4ED8] text-white text-xs font-medium px-3 py-2 rounded-[6px] hover:bg-blue-800 transition-colors"
                        onClick={handleAddDeposit}
                    >
                        + Agregar depósito
                    </CustomButton>
                </div>
            </div>

            <div className="flex items-center justify-between gap-4">
                <div className="flex gap-6 mt-2">
                    <p className="text-xs text-gray-500">
                        Monto aumento:{" "}
                        <span className="font-medium text-[#14205B]">
                            {CURRENCY_SYMBOL[currencyId]}{formatCurrencyInput(increaseAmount)}
                        </span>
                    </p>
                    <p className="text-xs text-gray-500">
                        Registrado:{" "}
                        <span className="font-medium text-[#14205B]">
                            {CURRENCY_SYMBOL[currencyId]}{formatCurrencyInput(registerTotalAmount)}
                        </span>
                    </p>
                </div>

                {remainingAmount === 0
                    ? <p className="text-xs text-green-500 font-medium">
                        • Monto completo
                    </p> 
                    : <p className="text-xs text-red-500 font-medium">
                            • Monto difiere: {CURRENCY_SYMBOL[currencyId]}{formatCurrencyInput(remainingAmount)}
                        </p>
                }
            </div>

            <CustomTableContainer parentRef={parentRef} data={virtualizer.getVirtualItems()}>
                <CustomTableHead>
                    <TableRow>
                        {HEADER_COLUMNS_VOUCHERS.map((col) => (
                            <CustomTableCell
                                key={col.id}
                                align="center"
                                width={col.width}
                            >
                                {col.label}
                            </CustomTableCell>
                        ))}
                    </TableRow>
                </CustomTableHead>

                <CustomTableBody virtualizer={virtualizer}>
                    {virtualizer.getVirtualItems().map((virtualRow) => {

                        const deposit = listDeposits[virtualRow.index];

                        return (
                            <TableRow data-index={virtualRow.index}
                                key={virtualRow.index}
                                ref={virtualizer.measureElement}
                                style={{
                                    transform: `translateY(${virtualRow.start}px)`,
                                    position: 'absolute',
                                    width: '100%',
                                    display: "table",
                                    tableLayout: "fixed",
                                    backgroundColor: '#FFF',
                                }}>

                                <CustomTableCell align="center" width={150} sx={{ fontSize: '13px' }}>{deposit.operationNumber}</CustomTableCell>
                                <CustomTableCell align="center" width={200} sx={{ fontSize: '13px' }}>{deposit.account}</CustomTableCell>
                                <CustomTableCell align="center" width={200} sx={{ fontSize: '13px' }}>{deposit.bankLongName}</CustomTableCell>
                                <CustomTableCell align="center" width={150} sx={{ fontSize: '13px' }}>{deposit.depositMethod}</CustomTableCell>
                                <CustomTableCell align="center" width={150} sx={{ fontSize: '13px' }}>{formatCurrencyInput(deposit.amount)}</CustomTableCell>
                                <CustomTableCell align="center" width={100} sx={{ fontSize: '13px' }}>{selectedClientFundExp.currencyName}</CustomTableCell>
                                <CustomTableCell align="center" width={150}>
                                    <div className="flex items-center justify-center gap-1">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setDepositRow(deposit)
                                                modalShowDepositDoc.openModal()
                                            }}
                                            className="cursor-pointer disabled:cursor-not-allowed text-blue-200 disabled:text-gray-50"
                                        >
                                            <EyeFillIcon />
                                        </button>

                                        <button type="button"
                                            onClick={() => handleDeleteDeposit(deposit.id)}
                                            className="cursor-pointer disabled:cursor-not-allowed text-blue-200 disabled:text-gray-50"
                                            disabled={viewMode}
                                        >
                                            <TrashIcon color="error" />
                                        </button>

                                        <button type="button"
                                            onClick={() => handleDownloadVoucher(deposit.id)}
                                        >
                                            <DownloadIcon fill="#154597" />
                                        </button>
                                    </div>
                                </CustomTableCell>
                            </TableRow>);
                    })}

                </CustomTableBody>
            </CustomTableContainer>

            <CustomModal
                open={modalMethods.open}
                onClose={modalMethods.closeModal}
                width="600px"
            >
                <div className="px-2 py-1">
                    <p className="text-xl font-medium text-[#14205B] mb-3">Registro de Depósito</p>

                    <RegisterFormDeposit
                        formMethods={formMethods}
                        onClose={modalMethods.closeModal}
                        onSubmit={onSubmit}
                        listAccountsByFund={listAccountsByFund}
                        isFetchingListAccountsByFund={isFetchingListAccountsByFund}
                        listDepositFormTypes={listDepositFormTypes}
                        isFetchingDepositFormTypes={isFetchingDepositFormTypes}
                        currencyId={currencyId}
                        isValidOperationNumVoucher={isValidOperationNumVoucher}
                        isFetchingValidateOperationNumVoucher={isFetchingValidateOperationNumVoucher}
                    />
                </div>
            </CustomModal>

            {
                modalShowDepositDoc.open && (
                    <ModalPreviewDeposit 
                        depositId={depositRow.id} 
                        modalShowDepositDoc={modalShowDepositDoc}
                        fileName={depositRow.voucherFile} 
                        />
                )
            }
        </div>
    )
}
