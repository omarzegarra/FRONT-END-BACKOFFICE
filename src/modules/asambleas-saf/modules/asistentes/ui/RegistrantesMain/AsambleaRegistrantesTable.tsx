import { Skeleton, TableRow } from "@mui/material";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { HEADERCOL_REGISTRANTES_TABLE } from "../../const/asistentes.const";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { useAsambleaRegistrantesTable } from "./useAsambleaRegistrantesTable";
import { useAsambleaRegistrantesContext } from "../../provider/AsambleaRegistrantesProvider";
import { AsambleaRegistrantesRow } from "./AsambleaRegistrantesRow";

export const AsambleaRegistrantesTable = () => {
    const {
        listRegistrantesAsam,
        isFetchingListRegistrantesAsam,
        parentRef,
        virtualizer,
        setUrlSearchPagParams,
        totalElements,
        totalPages,
        urlSearchPagParams,
    } = useAsambleaRegistrantesTable();

    const { listRegistrantesSelected, toggleSelectAllRows, listRegEnvioSelected, toggleSelectEnvioAllRows} = useAsambleaRegistrantesContext();

    return (
        <div className='space-y-5 mt-4'>
            {isFetchingListRegistrantesAsam ? (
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
                            {HEADERCOL_REGISTRANTES_TABLE.map((col) => (
                                <CustomTableCell
                                    align='center'
                                    width={col.width}
                                    key={col.id}>
                                     {col.content
                                        ? col.id === "actionZoom"
                                            ? col.content({
                                                data: listRegistrantesAsam,
                                                toggleSelectAllRows,
                                                checkedValue:
                                                    listRegistrantesSelected.length > 0
                                            })
                                            : col.content({
                                                data: listRegistrantesAsam,
                                                toggleSelectEnvioAllRows,
                                                checkedValue:
                                                    listRegEnvioSelected.length > 0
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
                            const registrante = listRegistrantesAsam[virtualRow.index];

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
                                    className={`${listRegistrantesSelected.includes(registrante)
                                        ? "bg-skyblue-150"
                                        : "bg-white"
                                        }`}>
                                    <AsambleaRegistrantesRow
                                        key={virtualRow.index}
                                        registranteAsamblea={registrante}
                                    />
                                </TableRow>
                            );
                        })}
                    </CustomTableBody>
                </CustomTableContainer>
            )}

            {isFetchingListRegistrantesAsam ? (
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