import { Skeleton, TableRow } from "@mui/material";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { TABLE_CLIENTES_COLUMNS } from "../../const/client-config";
import { useTableClientes } from "./useTableClientes";
import { RowClientes } from "./RowClientes";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { useClientesContext } from "../../provider/ClientesProvider";

export const ClientesTable = () => {
    const {
        dataTable,
        totalElements,
        totalPages,
        urlParams,
        setUrlParams,
        isFetchingDataTable,
        parentRef,
        virtualizer,
    } = useTableClientes();

    const { handleSelectClientConfigCP, toggleSelectAllRows, listClientConfigCP } = useClientesContext();

    return (
        <div className='space-y-5 w-full mx-auto'>
            {(isFetchingDataTable) ? (
                <Skeleton
                    variant='rectangular'
                    height={450}
                />
            ) : (
                <CustomTableContainer
                    classNameTable="overflow-hidden rounded-2xl"
                    parentRef={parentRef}
                    data={virtualizer.getVirtualItems()}>
                    <CustomTableHead>
                        <TableRow>
                            {(TABLE_CLIENTES_COLUMNS)
                                .map((col) => (

                                    <CustomTableCell
                                        align='center'
                                        width={col.width}
                                        key={col.id}>
                                        {col.content
                                            ? col.content({
                                                data: dataTable,
                                                toggleSelectAllRows,
                                                checkedValue:
                                                    listClientConfigCP.length > 0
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
                            const cliente = dataTable[virtualRow.index];

                            return (
                                <TableRow
                                    data-index={virtualRow.index}
                                    key={virtualRow.index}
                                    ref={virtualizer.measureElement}
                                    style={{
                                        transform: `translateY(${virtualRow.start}px)`,
                                        position: 'absolute',
                                        width: '100%',
                                        //backgroundColor: '#FFF',
                                        display: "table",
                                        tableLayout: "fixed",
                                    }}
                                    className={`${listClientConfigCP.includes(cliente) 
                                            ? "bg-skyblue-150" 
                                            : "bg-white"
                                        }`}>
                                    <RowClientes
                                        key={virtualRow.index}
                                        cliente={cliente}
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
                        setUrlParams={setUrlParams}
                        size={urlParams.size}
                        lastOpntion={totalElements}
                    />
                    <PaginationTable
                        totalPages={totalPages}
                        setUrlParams={setUrlParams}
                        pageParams={urlParams.page}
                    />
                </div>
            )}
        </div>
    );
}
