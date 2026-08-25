import { Skeleton, TableRow } from "@mui/material";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { HEADERCOL_COMMISSIONS_TABLE } from "../../../const/SetupFundConst";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { useSetupCommissionTable } from "./useSetupCommissionTable";
import { SetupCommissionsRow } from "./SetupCommissionRow";

export const SetupCommissionsTable = () => {
    const {
        dataTable,
        isFetchingDataTable,
        parentRef,
        virtualizer,
        setUrlSearchPagParams2,
        totalElements,
        totalPages,
        urlSearchPagParams2,
    } = useSetupCommissionTable();

    return (
        <div className='space-y-5 mt-4'>
            {isFetchingDataTable ? (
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
                            {HEADERCOL_COMMISSIONS_TABLE.map((col) => (

                                <CustomTableCell
                                    align='center'
                                    width={col.width}
                                    key={col.id}
                                    colSpan={col.colSpan}
                                    rowSpan={col.rowSpan}>
                                    {col.label}
                                </CustomTableCell>
                            ))}
                        </TableRow>
                        <TableRow>
                            {HEADERCOL_COMMISSIONS_TABLE.map((col, index) => (

                                index > 1 && index < 11
                                    ? [
                                        <CustomTableCell
                                            align='center'
                                            key={"factor" + col.id}
                                        >
                                            Factor
                                        </CustomTableCell>,
                                        <CustomTableCell
                                            align='center'
                                            key={"valorf" + col.id}
                                        >
                                            Valor Fijo
                                        </CustomTableCell>
                                    ]

                                    : []
                            ))}
                        </TableRow>
                    </CustomTableHead>

                    <CustomTableBody virtualizer={virtualizer}>
                        {virtualizer.getVirtualItems().map((virtualRow) => {
                            const commConfigFund = dataTable[virtualRow.index];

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
										display: "table",
          								tableLayout: "fixed"
                                    }}>
                                    <SetupCommissionsRow
                                        key={virtualRow.index}
                                        commFundConfig={commConfigFund}
                                    />
                                </TableRow>
                            );
                        })}
                    </CustomTableBody>
                </CustomTableContainer>
            )}

            {isFetchingDataTable ? (
                <Skeleton
                    variant='rectangular'
                    width='100%'
                    height={50}
                />
            ) : (
                <div className=' flex justify-between'>
                    <TotalElementSelect
                        totalElement={totalElements}
                        setUrlParams={setUrlSearchPagParams2}
                        size={urlSearchPagParams2.size}
                        lastOpntion={totalElements}
                    />
                    <PaginationTable
                        totalPages={totalPages}
                        setUrlParams={setUrlSearchPagParams2}
                        pageParams={urlSearchPagParams2.page}
                    />
                </div>
            )}
        </div>
    );
}
