import { Skeleton, TableRow, Tooltip } from "@mui/material";
import { useSetupTableAsamblea } from "./useSetupTableAsamblea";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { HEADERCOL_ASAMBLEAS_TABLE, HEADERCOL_ASAMBLEAS_TABLE_S2 } from "../../const";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { AsambleaConfigRow } from "./SetupRowAsamblea";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { InfoCircleIcon } from "@global/icons";

export const SetupTableAsamblea = () => {
    const {
        listFondosAsambleas,
        isFetchingListFondosAsambleas,
        parentRef,
        virtualizer,
        setUrlSearchPagParams,
        totalElements,
        totalPages,
        urlSearchPagParams,
        listQuorumBase
    } = useSetupTableAsamblea();

    return (
        <div className='space-y-5 mt-4'>
            {isFetchingListFondosAsambleas ? (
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
                            {HEADERCOL_ASAMBLEAS_TABLE.map((col) => (
                                <CustomTableCell
                                    align='center'
                                    width={col.width}
                                    rowSpan={col.rowSpan}
                                    colSpan={col.colSpan}
                                    key={col.id}>
                                    {col.label}
                                </CustomTableCell>
                            ))}
                        </TableRow>
                        <TableRow>
                            {HEADERCOL_ASAMBLEAS_TABLE_S2.map((col) => (
                                <CustomTableCell
                                    align='center'
                                    width={col.width}
                                    rowSpan={col.rowSpan}
                                    colSpan={col.colSpan}
                                    key={col.id}>
                                    {
                                        col.id === 'quorumBase1' || col.id === 'quorumBase2'
                                            ? <Tooltip title=
                                                {
                                                    <div>
                                                        <div>Q. Simple - Base Legal: {listQuorumBase[col.id].quorumSimple.baseLegal + " %"}</div>
                                                        <div>Q. Simple - Base Operativa: {listQuorumBase[col.id].quorumSimple.baseOperativa + " %"}</div>
                                                        <div>Q. Calificado - Base Legal: {listQuorumBase[col.id].quorumCalificado.baseLegal + " %"}</div>
                                                        <div>Q. Calificado - Base Operativa: {listQuorumBase[col.id].quorumCalificado.baseOperativa + " %"}</div>
                                                    </div>
                                                } placement="top" arrow>
                                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                                                    {col.label}
                                                    <InfoCircleIcon />
                                                </span>
                                            </Tooltip>
                                            : col.label
                                    }
                                </CustomTableCell>
                            ))}

                        </TableRow>
                    </CustomTableHead>

                    <CustomTableBody virtualizer={virtualizer}>
                        {virtualizer.getVirtualItems().map((virtualRow) => {
                            const asambleaConfig = listFondosAsambleas[virtualRow.index];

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
                                    }}>
                                    <AsambleaConfigRow
                                        key={virtualRow.index}
                                        asambleaConfig={asambleaConfig}
                                    />
                                </TableRow>
                            );
                        })}
                    </CustomTableBody>
                </CustomTableContainer>
            )}

            {isFetchingListFondosAsambleas ? (
                <Skeleton
                    variant='rectangular'
                    width='100%'
                    height={50}
                />
            ) : (
                <div className=' flex justify-between'>
                    <TotalElementSelect
                        totalElement={totalElements}
                        setUrlParams={setUrlSearchPagParams}
                        size={urlSearchPagParams.size}
                        lastOpntion={totalElements}
                    />
                    <PaginationTable
                        totalPages={totalPages}
                        setUrlParams={setUrlSearchPagParams}
                        pageParams={urlSearchPagParams.page}
                    />
                </div>
            )}
        </div>
    );
}
