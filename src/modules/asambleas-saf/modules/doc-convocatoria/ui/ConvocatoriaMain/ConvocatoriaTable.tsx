import { Skeleton, TableRow } from "@mui/material";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { HEADERCOL_GESTIONCONV_TABLE } from "../../const/doc-convocatoria.const";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { useConvocatoriaTable } from "./useConvocatoriaTable";
import { useConvocatoriaContext } from "../../provider/ConvocatoriaProvider";
import { ConvocatoriaConfigRow } from "./ConvocatoriaConfigRow";

export const ConvocatoriaTable = () => {
    const {
        listGestionConv,
        isFetchingListGestionConv,
        parentRef,
        virtualizer,
        setUrlSearchPagParams,
        totalElements,
        totalPages,
        urlSearchPagParams,
    } = useConvocatoriaTable();

    const { listSelectedConvConfig, toggleSelectAllRows, listSelectedPublicar, toggleSelectPubAllRows, listSelectedSend, toggleSelectSendAllRows } = useConvocatoriaContext();

    return (
        <div className='space-y-5 mt-4'>
            {isFetchingListGestionConv ? (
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
                            {HEADERCOL_GESTIONCONV_TABLE.map((col) => (
                                <CustomTableCell
                                    align='center'
                                    width={col.width}
                                    key={col.id}>
                                    {col.content
                                        ? col.id === "actionGen"
                                            ? col.content({
                                                data: listGestionConv,
                                                toggleSelectAllRows,
                                                checkedValue:
                                                    listSelectedConvConfig.length > 0
                                            })
                                            : col.id === "actionPub"
                                                ? col.content({
                                                    data: listGestionConv,
                                                    toggleSelectPubAllRows,
                                                    checkedValue:
                                                        listSelectedPublicar.length > 0
                                                })
                                                : col.content({
                                                    data: listGestionConv,
                                                    toggleSelectSendAllRows,
                                                    checkedValue:
                                                        listSelectedSend.length > 0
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
                            const convocatoriaConfig = listGestionConv[virtualRow.index];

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
                                    className={`${listSelectedConvConfig.includes(convocatoriaConfig)
                                        ? "bg-skyblue-150"
                                        : "bg-white"
                                        }`}>
                                    <ConvocatoriaConfigRow
                                        key={virtualRow.index}
                                        convocatoriaConfig={convocatoriaConfig}
                                    />
                                </TableRow>
                            );
                        })}
                    </CustomTableBody>
                </CustomTableContainer>
            )}

            {isFetchingListGestionConv ? (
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