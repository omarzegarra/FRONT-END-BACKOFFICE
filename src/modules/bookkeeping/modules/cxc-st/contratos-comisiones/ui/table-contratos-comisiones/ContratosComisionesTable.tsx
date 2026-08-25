import { Box, Skeleton, TableRow } from "@mui/material";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { TemplateReadySearch } from "modules/bookkeeping/components/TemplateReadySearch/TemplateReadySearch";
import { H } from "modules/bookkeeping/modules/plan-contable-maestro/utils/cuentaMaestra.utils";
import { COLUMNS_CONTRATOS_COMISIONES } from "../../const/columns.const";
import { useContratosComisionesTabla } from "./useContratosComisionesTabla";
import { useRef } from "react";

export const ContratosComisionesTable = () => {

    const {
        dataTable,
        isFetchingDataTable,
        limite,
        total,
        totalElements,
        setUrlParams,
        size,
        totalPages,
        page
    } = useContratosComisionesTabla();

    const anclaRef = useRef<HTMLDivElement>(null);
    const centinelaRef = useRef<HTMLTableRowElement>(null);
    const visibles = dataTable.slice(0, limite);

    return (
        <Box>
            { dataTable.length === 0 && !isFetchingDataTable? (
                <TemplateReadySearch
                    title="Empieza tu búsqueda"
                    desc="Usa los filtros y presiona buscar"
                />
            ): (
                <>
                    { isFetchingDataTable? (
                        <Skeleton variant="rectangular" height="400px"/>
                    ): (
                        <div ref={ anclaRef }>
                            <CustomTableContainer data={dataTable}>
                                <CustomTableHead>
                                    <TableRow>
                                        { COLUMNS_CONTRATOS_COMISIONES.map((column) => (
                                            <CustomTableCell
                                                key={ column.key }
                                                align="center"
                                                width="200px"
                                            >
                                                { column.label }
                                            </CustomTableCell>
                                        ))};
                                    </TableRow>
                                </CustomTableHead>

                                <CustomTableBody>
                                    { visibles.map((row) => (
                                        <TableRow key={ row.idPropuesta } style={{ height: H }}>
                                            <CustomTableCell align="center">
                                                { row.idPropuesta }
                                            </CustomTableCell>
                                            <CustomTableCell align="center">
                                                { row.numPropuesta }
                                            </CustomTableCell>
                                            <CustomTableCell align="center">
                                                { row.cliente }
                                            </CustomTableCell>
                                            <CustomTableCell align="center">
                                                { row.fideicomisario }
                                            </CustomTableCell>
                                            <CustomTableCell align="center">
                                                { row.destinatario }
                                            </CustomTableCell>
                                            <CustomTableCell align="center">
                                                { row.plazo }
                                            </CustomTableCell>
                                            <CustomTableCell align="center">
                                                { row.tasa }
                                            </CustomTableCell>
                                            <CustomTableCell align="center">
                                                { row.montoPrograma }
                                            </CustomTableCell>
                                            <CustomTableCell align="center">
                                                { row.fechaPropuesta }
                                            </CustomTableCell>
                                            <CustomTableCell align="center">
                                                { row.estado }
                                            </CustomTableCell>
                                        </TableRow>
                                    ))}
                                    { limite < total && (
                                        <tr ref={ centinelaRef } aria-hidden>
                                            <td colSpan={ COLUMNS_CONTRATOS_COMISIONES.length + 1 } style={{ padding: 0, border: 0 }}/>
                                        </tr>
                                    )}
                                </CustomTableBody>
                            </CustomTableContainer>
                        </div>
                    )}
                    <div className="mt-[25px] mb-3 flex justify-between">
                        { isFetchingDataTable? <Skeleton variant="rectangular" width="400px" height={48} /> : (
                            <TotalElementSelect totalElement={ totalElements } setUrlParams={ setUrlParams } lastOpntion={ totalElements } size={ size } />
                        )}
                        { isFetchingDataTable? <Skeleton variant="rectangular" width="400px" height={48} /> : (
                            <PaginationTable totalPages={ totalPages } setUrlParams={ setUrlParams } pageParams={ page } />
                        )}
                    </div>
                </>
            )}
        </Box>
    )

}