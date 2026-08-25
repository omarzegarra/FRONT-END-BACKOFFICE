import { CustomModal } from "@ui/CustomModal/CustomModal";
import { Skeleton, TableRow } from "@mui/material";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { HEADER_COLUMNS_PAYMENT_OPTIONS } from "modules/public-funds/const";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { IFundExpConfigDto } from "../../interfaces/fund-expiration.interface";
import { OptionPaymentRenovRow } from "./OptionPaymentRenovRow";
import { useManageOptionPayments } from "./useManageOptionPayment";
import { ModalFormOptionPayment } from "../FormOptionPayment/ModalFormOptionPayment";

interface IModalProps {
    isOpen: boolean;
    onClose: () => void;
    fundExpConfig: IFundExpConfigDto;
}

export const ManageOptionPayment = ({
    isOpen,
    onClose,
    fundExpConfig
}: IModalProps) => {

    const {
        parentRef,
        virtualizer,
        isFetchingListPaymentOptions,
        listPaymentOptions, optionPayRow, modalFormOptionPay,
        handleOpenFormOption
    } = useManageOptionPayments(Number(fundExpConfig.fondoConfigId));

    return (
        <>
            <CustomModal
                onClose={onClose}
                open={isOpen}
                width='1200px'
            >
                <div
                    className='px-4 py-4'>

                    <div className="flex items-center">
                        <h3 className="font-bold text-[20px] text-blue-400 lg:text-[32px]">
                            Opciones de Abono
                        </h3>
                    </div>
                    <div className="flex items-center mb-[20px]">
                        <h1 className="font-normal text-[10px] text-blue-400 lg:text-[20px]">
                            {fundExpConfig.nomFondo}
                        </h1>
                    </div>

                    <div className='space-y-5 mt-4'>
                        {isFetchingListPaymentOptions ? (
                            <Skeleton
                                variant='rectangular'
                                height={450}
                            />
                        ) : (
                            <CustomTableContainer
                                parentRef={parentRef}
                                data={virtualizer.getVirtualItems()}>
                                <CustomTableHead>
                                    <TableRow>
                                        {HEADER_COLUMNS_PAYMENT_OPTIONS.map((col) => (
                                            <CustomTableCell
                                                align='center'
                                                width={col.width}
                                                key={col.id}>
                                                {col.label}
                                            </CustomTableCell>
                                        ))}
                                    </TableRow>
                                </CustomTableHead>

                                <CustomTableBody virtualizer={virtualizer}>
                                    {virtualizer.getVirtualItems().map((virtualRow) => {
                                        const optionPaymentConfig = listPaymentOptions[virtualRow.index];

                                        return (
                                            <TableRow
                                                data-index={virtualRow.index}
                                                key={virtualRow.index}
                                                ref={virtualizer.measureElement}
                                                style={{
                                                    transform: `translateY(${virtualRow.start}px)`,
                                                    position: 'absolute',
                                                    width: '100%',
                                                    display: "table",
                                                    tableLayout: "fixed",
                                                    backgroundColor: '#FFF',
                                                }}
                                            >
                                                <OptionPaymentRenovRow
                                                    key={virtualRow.index}
                                                    fundExpConfig={fundExpConfig}
                                                    optionPaymentConfig={optionPaymentConfig}
                                                    handleOpenFormOption={handleOpenFormOption}
                                                />

                                            </TableRow>
                                        );
                                    })}
                                </CustomTableBody>
                            </CustomTableContainer>
                        )}

                    </div>
                </div>

            </CustomModal>

            {
                modalFormOptionPay.open && (
                    <ModalFormOptionPayment
                        isOpen={modalFormOptionPay.open}
                        onClose={modalFormOptionPay.closeModal}
                        selectedRow={optionPayRow}
                        fundExpConfig={fundExpConfig}
                    />
                )
            }
        </>

    )
}