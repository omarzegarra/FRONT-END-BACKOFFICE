import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useManageAccFundExp } from "./useManageAccFundExp";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { AddSquareIcon } from "@global/icons";
import { Skeleton, TableRow } from "@mui/material";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { HEADER_COLUMNS_ACCOUNTS_FUNDEXPIRATION } from "modules/public-funds/const";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { FundExpAccountsRow } from "./FundExpAccountsRow";
import { useFundExpirationContext } from "../../provider/FundExpirationProvider";

interface IModalManageAccForm {
    isOpen: boolean;
    onClose: () => void;
}

export const ManageAccountFundExp = ({
    isOpen,
    onClose,
}: IModalManageAccForm) => {

    const {
        parentRef,
        virtualizer,
        isFetchingListFundExpAccounts,
        listFundExpAccounts,
        setUrlPagParamsAccounts,
        totalElements,
        totalPages,
        urlPagParamsAccounts
    } = useManageAccFundExp();

    const { openModalAccFundExpForm } = useFundExpirationContext();

    return (
        <CustomModal
            onClose={onClose}
            open={isOpen}
            width='1500px'
        >
            <div
                className='px-4 py-4'>

                <div className="flex items-center">
                    <h3 className="font-bold text-[20px] text-blue-400 lg:text-[32px]">
                        Configuración Cuentas Vencimiento
                    </h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] items-center gap-y-4 gap-x-6 mt-4 xl:max-w-[100%] xl:ml-auto">

                    {/* Grupo 1 – Izquierda */}
                    <div className="grid grid-cols-2 gap-2"></div>

                    {/* Spacer */}
                    <div className="hidden lg:block" />

                    {/* Grupo 2 – Derecha */}
                    <div className="grid grid-cols-2 lg:grid-cols-1 gap-x-4 gap-y-4">
                        <CustomButton
                            variant='success'
                            sizes='sm'
                            type='button'
                            className="w-full h-full"
                            onClick={() => openModalAccFundExpForm(null)}
                        >
                            <AddSquareIcon />
                            Agregar
                        </CustomButton>
                    </div>
                </div>

                <div className='space-y-5 mt-4'>
                    {isFetchingListFundExpAccounts ? (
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
                                    {HEADER_COLUMNS_ACCOUNTS_FUNDEXPIRATION.map((col) => (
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
                                    const accountConfig = listFundExpAccounts[virtualRow.index];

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
                                            <FundExpAccountsRow
                                                key={virtualRow.index}
                                                fundExpAccountConfig={accountConfig}
                                            />
                                        </TableRow>
                                    );
                                })}
                            </CustomTableBody>
                        </CustomTableContainer>
                    )}

                    {isFetchingListFundExpAccounts ? (
                        <Skeleton
                            variant='rectangular'
                            width='100%'
                            height={50}
                        />
                    ) : (
                        <div className=' flex justify-between'>
                            <TotalElementSelect
                                totalElement={totalElements}
                                setUrlParams={setUrlPagParamsAccounts}
                                size={urlPagParamsAccounts.size}
                                lastOpntion={totalElements}
                            />
                            <PaginationTable
                                totalPages={totalPages}
                                setUrlParams={setUrlPagParamsAccounts}
                                pageParams={urlPagParamsAccounts.page}
                            />
                        </div>
                    )}
                </div>
            </div>

        </CustomModal>
    )
}