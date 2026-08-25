import { Box, Skeleton, TableRow } from "@mui/material";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { TemplateReadySearch } from "modules/bookkeeping/components/TemplateReadySearch/TemplateReadySearch";
import { useDinamicaContableTable } from "./useDinamicaContableTable";
import { COLUMNS_DINAMICA_CONTABLE } from "../../const/columns.const";
import { CloseIcon } from "@global/icons/CloseIcon";

export const DinamicaContableTable = () => {

    const {
        dataTable,
        isFetchingDataTable,
        removeReglaLocal
    } = useDinamicaContableTable();

    return (
        <Box>
            { dataTable.length === 0 && !isFetchingDataTable? (
                <TemplateReadySearch
                    title="Empieza tu búsqueda"
                    desc="Usa los filtros y presiona buscar para ver los registros contables."
                />
            ): (
                <>
                    { isFetchingDataTable? (
                        <Skeleton variant="rectangular" height="400px"/>
                    ): (
                        <CustomTableContainer data={dataTable}>
                            <CustomTableHead>
                                <TableRow>
                                    { COLUMNS_DINAMICA_CONTABLE.map((column) => (
                                        <CustomTableCell
                                            key={column.key}
                                            align="center"
                                            width="200px"
                                        >
                                            { column.label }
                                        </CustomTableCell>
                                    ))}
                                </TableRow>
                            </CustomTableHead>

                            <CustomTableBody>
                                {dataTable.map((row, index) => (
                                    <TableRow key={row.rowKey ?? `${row.cuenta}-${row.banco}-${row.cuentaBancaria || index}`}>
                                        <CustomTableCell align="center">
                                            {row.cuenta}
                                        </CustomTableCell>
 
                                        <CustomTableCell align="center">
                                            {row.tipo}
                                        </CustomTableCell>
 
                                        <CustomTableCell align="center">
                                            {row.sumaResta}
                                        </CustomTableCell>
 
                                        <CustomTableCell align="center">
                                            {row.nombreBanco}
                                        </CustomTableCell>
 
                                        <CustomTableCell align="center">
                                            {row.cuentaBancaria || "-"}
                                        </CustomTableCell>

                                        <CustomTableCell align="center">
                                            {row.parametro || "-"}
                                        </CustomTableCell>
                                        <CustomTableCell align="center">
                                            <div className="flex items-center justify-center gap-3">
                                                <CloseIcon
                                                    className="text-red-100 cursor-pointer"
                                                    onClick={() => removeReglaLocal(row.rowKey)}
                                                />
                                            </div>
                                        </CustomTableCell>
                                    </TableRow>
                                ))}
                            </CustomTableBody>
                        </CustomTableContainer>
                    ) }
                </>
            ) }
        </Box>
    );
}