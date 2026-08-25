import { Skeleton, TableRow } from "@mui/material";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { HEADERCOL_ASISTENCIA_PREV_TABLE } from "../../const/asistencia-preview.const";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { useAsistenciaPreviewTable } from "./useAsistenciaPreviewTable";
import { useAsistenciaPreviewContext } from "../../provider/AsistenciaPreviewProvider";
import { AsistenciaPreviewRow } from "./AsistenciaPreviewRow";

export const AsistenciaPreviewTable = () => {
    const {
        listAsistenciaPreview,
        isFetchingListAsistenciaPreview,
        parentRef,
        virtualizer,
        setUrlSearchPagParams,
        totalElements,
        totalPages,
        urlSearchPagParams,
    } = useAsistenciaPreviewTable();

    const { listAsistentePrevSelected, toggleSelectAllRows} = useAsistenciaPreviewContext();

    return (
        <div className='space-y-5 mt-4'>
            {isFetchingListAsistenciaPreview ? (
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
                            {HEADERCOL_ASISTENCIA_PREV_TABLE.map((col) => (
                                <CustomTableCell
                                    align='center'
                                    width={col.width}
                                    key={col.id}>
                                    {col.content
                                        ? col.content({
                                                data: listAsistenciaPreview,
                                                toggleSelectAllRows,
                                                checkedValue:
                                                    listAsistentePrevSelected.length > 0
                                        })
                                        : (
                                            <span style={{ display: "block", width: "100%" }}>
                                                {col.label}
                                            </span>
                                        )
                                    }
                                </CustomTableCell>
                            ))}
                        </TableRow>
                    </CustomTableHead>

                    <CustomTableBody virtualizer={virtualizer}>
                        {virtualizer.getVirtualItems().map((virtualRow) => {
                            const asistentePreview = listAsistenciaPreview[virtualRow.index];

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
                                        //backgroundColor: '#FFF',
                                    }}
                                    className={`${listAsistentePrevSelected.includes(asistentePreview)
                                        ? "bg-skyblue-150"
                                        : "bg-white"
                                        }`}>
                                    <AsistenciaPreviewRow
                                        key={virtualRow.index}
                                        asistentePreview={asistentePreview}
                                    />
                                </TableRow>
                            );
                        })}
                    </CustomTableBody>
                </CustomTableContainer>
            )}

            {isFetchingListAsistenciaPreview ? (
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