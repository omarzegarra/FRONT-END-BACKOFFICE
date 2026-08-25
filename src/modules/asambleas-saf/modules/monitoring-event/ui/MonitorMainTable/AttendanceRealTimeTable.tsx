import { Skeleton, TableRow } from "@mui/material";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { AttendanceRTimeRow } from "./AttendanceRTimeRow";
import { HEADERCOL_MONITORING_TABLE } from "../../const/monitor-event.const";
import { useMonitoringAttendamceTable } from "./useMonitoringAttendanceTable";

export const AttendanceRealTimeTable = () => {
    
    const { parentRef,
        virtualizer,
        isFetchingListAttendanceTable,
        listAttendanceTable,
        setUrlSearchPagParams,
        totalElements,
        totalPages,
        handleUpdateAttendanceRegistrant,
        urlSearchPagParams } = useMonitoringAttendamceTable()

    return (
        <div className='space-y-5 mt-4'>
            {isFetchingListAttendanceTable ? (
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
                            {HEADERCOL_MONITORING_TABLE.map((col) => (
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
                            const asistantZoom = listAttendanceTable[virtualRow.index];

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
                                        backgroundColor: '#FFF'
                                    }}
                                    >
                                    <AttendanceRTimeRow
                                        key={virtualRow.index}
                                        asistantZoom={asistantZoom}
                                        handleUpdateAttendanceRegistrant= {handleUpdateAttendanceRegistrant}
                                    />
                                </TableRow>
                            );
                        })}
                    </CustomTableBody>
                </CustomTableContainer>
            )}

            {isFetchingListAttendanceTable ? (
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