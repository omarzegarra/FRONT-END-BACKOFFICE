import { Box, Skeleton, TableRow } from "@mui/material";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { useAssetManagementTableResum } from "./useAssetManagementTableResum";
import { ASSET_MANAGEMENT_RESUM_COLUMNS } from "../../const/columns.const";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";

export const AssetManagementTableResum = () => {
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
    } = useAssetManagementTableResum();

    return (
        <Box>
            { isFetchingDataTable? (
                    <Skeleton
                        variant="rectangular"
                        height={400}
                    />
                ): (
                    <CustomTableContainer
                        parentRef={parentRef}
                        data={virtualizer.getVirtualItems()}
                    >
                        <CustomTableHead>
                            <TableRow>
                                { ASSET_MANAGEMENT_RESUM_COLUMNS.map((column, i) => (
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
                        <CustomTableBody virtualizer={virtualizer}>
                            { virtualizer.getVirtualItems().map((virtualRow) => {
                                const row = dataTable[virtualRow.index];
                                return (
                                    <TableRow
                                        data-index={virtualRow.index}
                                        key={virtualRow.index}
                                        ref={virtualizer.measureElement}
                                        style={{
                                            transform: `translateY(${virtualRow.start}px)`,
                                            position: `absolute`,
                                            width: '100%',
                                            background: '#FFF'
                                        }}
                                    >
                                        <CustomTableCell
                                            width='240px'
                                            align='center'
                                        >
                                            { row.codemp }
                                        </CustomTableCell>
                                        <CustomTableCell
                                            width='240px'
                                            align='center'
                                        >
                                            { row.nomemp }
                                        </CustomTableCell>
                                        <CustomTableCell
                                            width='240px'
                                            align='center'
                                        >
                                            { row.cantidadActivos }
                                        </CustomTableCell>
                                        <CustomTableCell
                                            width='240px'
                                            align='center'
                                        >
                                            { row.cantidadActivos - row.sinDocumentos }
                                        </CustomTableCell>
                                        <CustomTableCell
                                            width='240px'
                                            align='center'
                                        >
                                            { row.sinDocumentos }
                                        </CustomTableCell>
                                        <CustomTableCell
                                            width='240px'
                                            align='center'
                                        >
                                            { row.cantidadActivos - row.sinCotizacion }
                                        </CustomTableCell>
                                        <CustomTableCell
                                            width='240px'
                                            align='center'
                                        >
                                            { row.sinCotizacion }
                                        </CustomTableCell>
                                        <CustomTableCell
                                            width='240px'
                                            align='center'
                                        >
                                            { row.cantidadActivos - row.sinPartidaRegistral }
                                        </CustomTableCell>
                                        <CustomTableCell
                                            width='240px'
                                            align='center'
                                        >
                                            { row.sinPartidaRegistral }
                                        </CustomTableCell>
                                        <CustomTableCell
                                            width='240px'
                                            align='center'
                                        >
                                            { row.cantidadActivos - row.sinCertificadoContable }
                                        </CustomTableCell>
                                        <CustomTableCell
                                            width='240px'
                                            align='center'
                                        >
                                            { row.sinCertificadoContable }
                                        </CustomTableCell>
                                        <CustomTableCell
                                            width='240px'
                                            align='center'
                                        >
                                            { row.cantidadActivos - row.sinCopiaLiteral }
                                        </CustomTableCell>
                                        <CustomTableCell
                                            width='240px'
                                            align='center'
                                        >
                                            { row.sinCopiaLiteral }
                                        </CustomTableCell>
                                        <CustomTableCell
                                            width='240px'
                                            align='center'
                                        >
                                            { row.cantidadActivos - row.sinPolizaSeguro }
                                        </CustomTableCell>
                                        <CustomTableCell
                                            width='240px'
                                            align='center'
                                        >
                                            { row.sinPolizaSeguro }
                                        </CustomTableCell>
                                    </TableRow>
                                )
                            })}
                        </CustomTableBody>
                    </CustomTableContainer>
                )
            }
            <div className='mt-[25px] mb-3 flex justify-between w-full'>
                { isFetchingDataTable? (
                    <Skeleton
                        variant="rectangular"
                        height={50}
                        className="w-full"
                    />
                ): (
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
    )
}