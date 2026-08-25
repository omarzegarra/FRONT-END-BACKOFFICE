import { Skeleton, TableRow } from "@mui/material";
import { useGeneradorCPTable } from "./useGeneradorCPTable";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { HEADERCOL_GENCARTAPODER_TABLE } from "../../const/generador-cp";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { ClienteCartaPoderRow } from "./GeneradorCPRow";
import { useGeneradorCPContext } from "../../provider/GenCartaPoderProvider";

export const GeneradorCPTable = () => {
    const {
        listClienteCartasPoder,
        isFetchingListClientesCP,
        parentRef,
        virtualizer,
        setUrlSearchPagParams,
        totalElements,
        totalPages,
        urlSearchPagParams,
        handleDownloadCP,
        isUserSAF
    } = useGeneradorCPTable();

    const { listCartasPoder, toggleSelectAllRows, listSelectedCPFirma, toggleSelectFirmaAllRows } = useGeneradorCPContext()

    return (
        <div className='space-y-5 mt-4'>
            {isFetchingListClientesCP ? (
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
                            {HEADERCOL_GENCARTAPODER_TABLE.map((col) => (
                                <CustomTableCell
                                    align='center'
                                    width={col.width}
                                    key={col.id}>
                                    {col.content
                                        ? col.id === "actionSign"
                                            ? col.content({
                                                data: listClienteCartasPoder,
                                                toggleSelectFirmaAllRows,
                                                checkedValue:
                                                    listSelectedCPFirma.length > 0
                                            })
                                            : col.content({
                                                data: listClienteCartasPoder,
                                                toggleSelectAllRows,
                                                checkedValue:
                                                    listCartasPoder.length > 0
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
                            const clienteCartaPoder = listClienteCartasPoder[virtualRow.index];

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
                                    className={`${listCartasPoder.includes(clienteCartaPoder) || listSelectedCPFirma.includes(clienteCartaPoder) 
                                            ? "bg-skyblue-150" 
                                            : "bg-white"
                                        }`}>
                                    <ClienteCartaPoderRow
                                        key={virtualRow.index}
                                        clienteCartaPoder={clienteCartaPoder}
                                        handleDownloadCP={handleDownloadCP}
                                        isUserSAF= {isUserSAF}
                                    />
                                </TableRow>
                            );
                        })}
                    </CustomTableBody>
                </CustomTableContainer>
            )}

            {isFetchingListClientesCP ? (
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