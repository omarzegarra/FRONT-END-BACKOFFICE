import { CustomModal } from "@ui/CustomModal/CustomModal";
import { IDinamicaTransaccionItem } from "../../interface/dinamica-contable.interface";
import { useModalVerReglas } from "./useModalVerReglas";
import { Box, Skeleton, TableRow, Tooltip } from "@mui/material";
import { TemplateReadySearch } from "modules/bookkeeping/components/TemplateReadySearch/TemplateReadySearch";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { COLUMNS_DINAMICA_CONTABLE } from "../../const/columns.const";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CloseIcon } from "@global/icons";
import { IconEliminar } from "@global/icons/IconEliminar";
import { getTipoMonedaLabel } from "modules/bookkeeping/modules/plan-contable-maestro/utils/cuentaMaestra.utils";

interface IModalVerReglasProps {
    open?: boolean;
    onClose?: () => void;
    transaccion: IDinamicaTransaccionItem;
    patrimonio: string;
    moneda: string;
}

export const ModalVerReglas = ({
    open,
    onClose,
    transaccion,
    patrimonio,
    moneda
}: IModalVerReglasProps) => {

    const { dataTable, isFetching, eliminarRegla } = useModalVerReglas(
        open ?? false,
        transaccion,
        patrimonio,
        moneda
    );

    return (
        <CustomModal width="1100px" open={open} onClose={onClose}>
            <div className="flex flex-col gap-4">

                <h3 className="font-medium text-xl text-blue-400 lg:text-3xl">
                    {transaccion.trx} — {transaccion.descripcion}
                </h3>

                <Box>
                    {isFetching ? (
                        <Skeleton variant="rectangular" height="300px" />
                    ) : dataTable.length === 0 ? (
                        <TemplateReadySearch
                            title="Sin reglas"
                            desc="Esta transacción no tiene configuración registrada."
                        />
                    ) : (
                        <CustomTableContainer data={dataTable}>
                            <CustomTableHead>
                                <TableRow>
                                    {COLUMNS_DINAMICA_CONTABLE.map((column) => (
                                        <CustomTableCell
                                            key={column.key}
                                            align="center"
                                            width="200px"
                                        >
                                            {column.label}
                                        </CustomTableCell>
                                    ))}
                                </TableRow>
                            </CustomTableHead>
                            <CustomTableBody>
                                {dataTable.map((row, index) => (
                                    <TableRow key={row.rowKey ?? `${row.cuenta}-${index}`}>
                                        <CustomTableCell align="center">{row.cuenta}</CustomTableCell>
                                        <CustomTableCell align="center">{row.tipo}</CustomTableCell>
                                        <CustomTableCell align="center">{getTipoMonedaLabel(row.moneda)}</CustomTableCell>
                                        <CustomTableCell align="center">{row.nombreBanco}</CustomTableCell>
                                        <CustomTableCell align="center">{row.cuentaBancaria || "-"}</CustomTableCell>
                                        {/* <CustomTableCell align="center">{row.parametro || "-"}</CustomTableCell> */}
                                        <CustomTableCell align="center">
                                            <div className="flex items-center justify-center gap-3">

                                                <Tooltip title="Eliminar cuenta">
                                                    <button
                                                        type="button"
                                                        onClick={() => eliminarRegla(row)}
                                                        className="p-1 text-red-500 hover:text-red-700"
                                                    >
                                                        <IconEliminar/>
                                                    </button>
                                                </Tooltip>
                                                {/* <IconEliminar
                                                    className="text-red-100 cursor-pointer"
                                                    onClick={() => removeReglaLocal(row.rowKey)}
                                                /> */}
                                            </div>
                                        </CustomTableCell>
                                    </TableRow>
                                ))}
                            </CustomTableBody>
                        </CustomTableContainer>
                    )}
                </Box>

                <div className="flex justify-end">
                    <button
                        className="h-12 px-8 btn-white-blue"
                        type="button"
                        onClick={onClose}
                    >
                        Cerrar
                    </button>
                </div>

            </div>
        </CustomModal>
    );
};