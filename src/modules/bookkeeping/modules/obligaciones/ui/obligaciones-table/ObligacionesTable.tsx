import { Box, Skeleton, TableRow } from "@mui/material";
import { useObligacionesTable } from "./useObligacionesTable";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { OBLIGACIONES_COLUMNS } from "../../const/columns.const";
import { EyeFillIcon } from "@global/icons";

export const ObligacionesTable = () => {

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
        currentItem,
        handleViewDetails
    } = useObligacionesTable();

    const getStatusBadge = (estado: string) => {
        const statusColors = {
            'PENDIENTE': 'bg-yellow-100 text-yellow-800',
            'VENCIDA': 'bg-red-100 text-red-800',
            'PAGADA': 'bg-green-100 text-green-800',
            'CANCELADA': 'bg-gray-100 text-gray-800',
        };
        return statusColors[estado] || 'bg-gray-100 text-gray-800';
    };

    return (
        <Box>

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
                            {OBLIGACIONES_COLUMNS.map((column, i) => (
                                <CustomTableCell
                                    key={i}
                                    align="center"
                                    sx={{ width: column.width }}
                                >
                                    {column.label}
                                </CustomTableCell>
                            ))}
                        </TableRow>
                    </CustomTableHead>

                    <CustomTableBody virtualizer={virtualizer}>
                        {virtualizer.getVirtualItems().map((virtualRow) => {
                            const item = dataTable[virtualRow.index];
                            return (
                                <TableRow
                                    key={virtualRow.key}
                                    ref={virtualizer.measureElement}
                                    data-index={virtualRow.index}
                                    className="hover:bg-gray-50 cursor-pointer"
                                >
                                    <CustomTableCell align="center">
                                        {item?.codigo || '-'}
                                    </CustomTableCell>
                                    
                                    <CustomTableCell align="left">
                                        {item?.descripcion || '-'}
                                    </CustomTableCell>
                                    
                                    {/* Estado - Centro con badge */}
                                    <CustomTableCell align="center">
                                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(item?.estado)}`}>
                                            {item?.estado || '-'}
                                        </span>
                                    </CustomTableCell>
                                    
                                    <CustomTableCell align="center">
                                        {item?.tipoObligacion || '-'}
                                    </CustomTableCell>
                                    
                                    <CustomTableCell align="center">
                                        {item?.fechaVencimiento || '-'}
                                    </CustomTableCell>
                                    
                                    <CustomTableCell align="center">
                                        {item?.monto ? `${item.monto.toLocaleString()}` : '-'}
                                    </CustomTableCell>
                                    
                                    <CustomTableCell align="center">
                                        {item?.moneda || '-'}
                                    </CustomTableCell>
                                    
                                    <CustomTableCell align="center">
                                        <button
                                            onClick={() => handleViewDetails(item)}
                                            className="p-2 text-blue-600 hover:text-blue-800 transition-colors"
                                            title="Ver detalles"
                                        >
                                            <EyeFillIcon className="text-[18px]" />
                                        </button>
                                    </CustomTableCell>
                                </TableRow>
                            );
                        })}
                    </CustomTableBody>
                </CustomTableContainer>
            )}

            <div className="flex flex-col sm:flex-row justify-between items-center mt-4 gap-4">
                <TotalElementSelect
                    totalElement={totalElements}
                    setUrlParams={setUrlParams}
                    size={size}
                    lastOpntion={totalElements}
                />

                <PaginationTable
                    totalPages={totalPages}
                    setUrlParams={setUrlParams}
                    pageParams={page}
                />
            </div>

        </Box>
    );
};