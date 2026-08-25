import { Box, Skeleton, TableRow } from "@mui/material";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { useAssetManagementDashboardTable } from "./useAssetManagementDashboardTable";
import { ASSET_MANAGEMENT_DASHBOARD_COLUMNS } from "../../const/columns.const";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { EstadoBadge } from "../../components/EstadoBadge";
import { formatDateToString } from "@global/utils/formatDate";

export const AssetManagementDashboardTable = () => {

    const {
        isFetchingDataTable,
        parentRef,
        virtualizer,
        dataTable,
        totalElements,
        setUrlParams,
        size,
        totalPages,
        page,
        isLoadingDataTable
    } = useAssetManagementDashboardTable();

    const virtualRows = virtualizer.getVirtualItems();
console.log("RENDER TABLE", {
        isLoadingDataTable,
        isFetchingDataTable,
        dataLength: dataTable.length,
        totalElements,
        size,
        page,
    });
    return (
        <Box sx={{ position: "relative" }}>
            {isLoadingDataTable  ? (
                <Skeleton variant="rectangular" height={400} />
            ) : (
                <CustomTableContainer
                    parentRef={parentRef}
                    data={virtualRows}
                >
                    <CustomTableHead>
                        <TableRow>
                            {ASSET_MANAGEMENT_DASHBOARD_COLUMNS.map((column) => (
                                <CustomTableCell
                                    key={column.key}
                                    align="center"
                                    width="240px"
                                >
                                    {column.label}
                                </CustomTableCell>
                            ))}
                        </TableRow>
                    </CustomTableHead>

                    <CustomTableBody 
                    // virtualizer={virtualizer}
                    >
                        {/* {virtualRows.map((virtualRow) => { */}
                            {/* const row = dataTable?.[virtualRow.index]; */}
                            {/* if (!row) return null; */}
                        {dataTable.map((row, index) => (
                            // return (
                                <TableRow
                                    // data-index={virtualRow.index}
                                    // key={virtualRow.index}
                                    key={index}
                                    // ref={virtualizer.measureElement}
                                    // style={{
                                    //     transform: `translateY(${virtualRow.start}px)`,
                                    //     position: "absolute",
                                    //     width: "100%",
                                    //     background: "#FFF",
                                    // }}
                                >
                                    <CustomTableCell width="270px" align="center">
                                        {row.activoNombre}
                                    </CustomTableCell>
                                    <CustomTableCell width="270px" align="center">
                                        {row.patrimoniNombre}
                                    </CustomTableCell>
                                    <CustomTableCell width="270px" align="center">
                                        {row.tipoDocumento}
                                    </CustomTableCell>
                                    <CustomTableCell width="270px" align="center">
                                        {row.idDocumento}
                                    </CustomTableCell>
                                    <CustomTableCell width="270px" align="center">
                                        {formatDateToString(row.fechaEmision)}
                                    </CustomTableCell>
                                    <CustomTableCell width="270px" align="center">
                                        {formatDateToString(row.fechaVencimiento)}
                                    </CustomTableCell>
                                    <CustomTableCell width="270px" align="center">
                                        <EstadoBadge estado={row.estadoDocumento} />
                                    </CustomTableCell>
                                </TableRow>
                            // );
                        // })}
                        ))}
                    </CustomTableBody>
                </CustomTableContainer>
            )}

            <div className="mt-[25px] mb-3 flex justify-between w-full">
                {isLoadingDataTable  ? (
                    <Skeleton variant="rectangular" height={50} className="w-full" />
                ) : (
                    <>
                        <TotalElementSelect
                            totalElement={totalElements}
                            setUrlParams={setUrlParams}
                            lastOpntion={totalElements}
                            size={size}
                        />
                        <PaginationTable
                            totalPages={totalPages}
                            setUrlParams={setUrlParams}
                            pageParams={page}
                        />
                    </>
                )}
            </div>
        </Box>
    );
};