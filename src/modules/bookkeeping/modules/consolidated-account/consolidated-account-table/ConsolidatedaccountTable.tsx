import { Box, Skeleton, TableRow } from "@mui/material"
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { TemplateReadySearch } from "modules/bookkeeping/components/TemplateReadySearch/TemplateReadySearch";
import { COLUMNS_CONSOLIDATED_ACCOUNT } from "../const/columns.const";
import { useConsolidatedAccountTable } from "./useConsolidatedAccountTable";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { StatusCell } from "../ui/StatusCell";

export const ConsolidatedaccountTable = () => {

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
        resetSelectRow
    } = useConsolidatedAccountTable();

    return (
        <Box>
            { dataTable.length === 0 ? (
                <TemplateReadySearch
                    title="Empieza tu búsqueda"
                    desc="Usa los filtros y presiona buscar para ver los registros contables."
                />
            ): (
                <>
                    { isFetchingDataTable? (
                        <Skeleton
                            variant="rectangular"
                            height="400px"
                        />
                    ): (
                        <div className="flex flex-col gap-4" id="consolidado-pdf"> 
                        <CustomTableContainer
                            parentRef={ parentRef }
                            data={ dataTable }>

                                <CustomTableHead>
                                    <TableRow>
                                        { COLUMNS_CONSOLIDATED_ACCOUNT.map((column, i) => (
                                            <CustomTableCell
                                                key={column.key}
                                                align="center"
                                                width="200px">
                                                { column.label }
                                            </CustomTableCell>
                                        ))}
                                    </TableRow>
                                </CustomTableHead>
                                <CustomTableBody>
                                    {dataTable.map((row, index) => (

                                            <TableRow 
                                                key={row.libreria}
                                                ref={virtualizer.measureElement}
                                                sx={{
												backgroundColor: '#FFFFFF',
											}}>
                                                    <CustomTableCell
                                                        width="200px"
                                                        align="center"
                                                    >
                                                        {row.libreria}
                                                    </CustomTableCell>
                                                    <CustomTableCell
                                                        width="200px"
                                                        align="center"
                                                    >
                                                       {row.nomEmp}
                                                    </CustomTableCell>
                                                    <CustomTableCell
                                                        width="200px"
                                                        align="center"
                                                    >
                                                        {row.mesesCerrados}
                                                    </CustomTableCell>
                                                    <CustomTableCell
                                                        width="200px"
                                                        align="center"
                                                    >
                                                        <StatusCell value={row.ene} />
                                                    </CustomTableCell>
                                                    <CustomTableCell
                                                        width="200px"
                                                        align="center"
                                                    >
                                                        <StatusCell value={row.feb}/>
                                                    </CustomTableCell>
                                                    <CustomTableCell
                                                        width="200px"
                                                        align="center"
                                                    >
                                                        <StatusCell value={row.mar}/>
                                                        
                                                    </CustomTableCell>
                                                    <CustomTableCell
                                                        width="200px"
                                                        align="center"
                                                    >
                                                        <StatusCell value={row.abr}/>
                                                    </CustomTableCell>
                                                    <CustomTableCell
                                                        width="200px"
                                                        align="center"
                                                    >
                                                        <StatusCell value={row.may}/>
                                                    </CustomTableCell>
                                                    <CustomTableCell
                                                        width="200px"
                                                        align="center"
                                                    >
                                                        <StatusCell value={row.jun}/>
                                                    </CustomTableCell>
                                                    <CustomTableCell
                                                        width="200px"
                                                        align="center"
                                                    >
                                                        <StatusCell value={row.jul}/>
                                                    </CustomTableCell>
                                                    <CustomTableCell
                                                        width="200px"
                                                        align="center"
                                                    >
                                                        <StatusCell value={row.ago}/>
                                                    </CustomTableCell>
                                                    <CustomTableCell
                                                        width="200px"
                                                        align="center"
                                                    >
                                                        <StatusCell value={row.set}/>
                                                    </CustomTableCell>
                                                    <CustomTableCell
                                                        width="200px"
                                                        align="center"
                                                    >
                                                        <StatusCell value={row.oct}/>
                                                    </CustomTableCell>
                                                    <CustomTableCell
                                                        width="200px"
                                                        align="center"
                                                    >
                                                        <StatusCell value={row.nov}/>
                                                    </CustomTableCell>
                                                    <CustomTableCell
                                                        width="200px"
                                                        align="center"
                                                    >
                                                        <StatusCell value={row.dic}/>
                                                    </CustomTableCell>
                                                </TableRow>
                                    ))}
                                </CustomTableBody>
                        </CustomTableContainer>
                        </div>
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
                                size={size}
                                lastOpntion={totalElements}
                                clearRowSelect={resetSelectRow}
                                setUrlParams={setUrlParams}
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
                                clearRowSelect={resetSelectRow}
                            />
                        )}
                    </div>
                </>
            )}
        </Box>
    )
}