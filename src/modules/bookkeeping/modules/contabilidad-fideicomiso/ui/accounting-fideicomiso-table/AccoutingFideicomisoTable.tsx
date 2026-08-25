import { Box, Skeleton, TableRow } from "@mui/material";
import { useAccountingFideicomisoTable } from "./useAccountingFideicomisoTable";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { ACCOUTING_FIDEICOMISO_COLUMNS } from "../../const/columns.const";
import { EyeFillIcon } from "@global/icons";
import { ModalReportAccountingFideicomiso } from "../modal-report-accounting-fideicomiso/ModalReportAccountingFideicomiso";

export const AccountingFideicomisoTable = () => {

    const {
        parentRef,
        virtualizer,
        dataTable,
        isFetchingDataTable,
        setUrlParams,
        totalElements,
        totalPages,
        page,
        size,
        modalDetails,
        currentItem
    } = useAccountingFideicomisoTable();

    return (
        <Box>

            <ModalReportAccountingFideicomiso
                open={modalDetails.open}
                onClose={modalDetails.closeModal}
                data={currentItem}
                className="cursor-pointer"
            />

            {isFetchingDataTable ? (
                <Skeleton
                    variant='rectangular'
                    height={400}
                />
            ) : (

                <CustomTableContainer
                    parentRef={parentRef}
                    data={virtualizer.getVirtualItems()}
                >

                    <CustomTableHead>
                        <TableRow>
                            {ACCOUTING_FIDEICOMISO_COLUMNS.map((column, i) => (
                                <CustomTableCell
                                    key={i}
                                    align='center'
                                    width='25%'>
                                    {column.label}
                                </CustomTableCell>
                            ))}
                        </TableRow>
                    </CustomTableHead>
                    <CustomTableBody virtualizer={virtualizer}>
                        {virtualizer.getVirtualItems().map((virtualRow) => {
                            const row = dataTable[virtualRow.index];

                            return (
                                <TableRow
                                    data-index={virtualRow.index}
                                    key={virtualRow.index}
                                    ref={virtualizer.measureElement}
                                    style={{
                                        transform: `translateY(${virtualRow.start}px)`,
                                        position: 'absolute',
                                        width: '100%',
                                        backgroundColor: '#FFF',
                                    }}>
                                    <CustomTableCell
                                        width='25%'
                                        align='center'>
                                        {row.libreria}
                                    </CustomTableCell>
                                    <CustomTableCell
                                        width='25%'
                                        align='center'>
                                        {row.strNombFidu}
                                    </CustomTableCell>
                                    <CustomTableCell
                                        width='25%'
                                        align='center'>
                                        {row.strTipoFide}
                                    </CustomTableCell>
                                    <CustomTableCell
                                        width='25%'
                                        align='center'>
                                        <EyeFillIcon
                                            className='text-blue-400 cursor-pointer'
                                            onClick={() => modalDetails.openModal(row)}
                                        />
                                    </CustomTableCell>
                                </TableRow>
                            );
                        })}
                    </CustomTableBody>

                </CustomTableContainer>
            )}
            <div className='mt-[25px] mb-3 flex justify-between'>
                {isFetchingDataTable ? (
                    <Skeleton
                        variant='rectangular'
                        width='400px'
                        height={48}
                    />
                ) : (
                    <TotalElementSelect
                        totalElement={totalElements}
                        setUrlParams={setUrlParams}
                        size={size}
                    />
                )}
                {isFetchingDataTable ? (
                    <Skeleton
                        variant='rectangular'
                        width='400px'
                        height={48}
                    />
                ) : (
                    <PaginationTable
                        totalPages={totalPages}
                        setUrlParams={setUrlParams}
                        pageParams={page}
                    />
                )}
            </div>
        </Box>

    );

};
