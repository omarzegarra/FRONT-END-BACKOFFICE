import { Box, Chip, Modal, Skeleton, TableRow } from "@mui/material";
import { IMovimientosContablesItem } from "../../interface/movimientosContables.interface";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { COLUMNS_DETALLE_MOVIMIENTOS_CONTABLES } from "../../const/columns.const";

interface Props {
    open: boolean;
    onClose: () => void;
    data: IMovimientosContablesItem[];
    loading: boolean;
    movimiento: IMovimientosContablesItem | null;
    transaccion?: string;
}

const formatDate = (row?: IMovimientosContablesItem | null) => {
    if (!row) {
        return "-";
    }
    return `${ row.dia }/${ row.mes }/${ row.ano }`;
}

const formatAmount = (value: number) => {
    return new Intl.NumberFormat("es-PE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(value?? 0);
}

export const ModalDetalleMovimientoContable = ({
    open,
    onClose,
    data,
    loading,
    movimiento,
    transaccion
}: Props) => {

    const totalDebe = data.reduce((acc, row) => {
        return row.debitoCredito === "D"? acc + Number(row.monto?? 0): acc;
    }, 0);

    const totalHaber = data.reduce((acc, row) => {
        return row.debitoCredito === "H"? acc + Number(row.monto?? 0): acc;
    }, 0);

    const diferencia = totalDebe - totalHaber;
    const cuadra = Math.abs(diferencia) < 0.01;

    return (
        <Modal open={open} onClose={onClose}>
            <Box className="absolute left-1/2 top-1/2 flex max-h-[90vh] w-[90vw] max-w-[900px] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-lg bg-white p-6">
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-blue-300">
                        Comprobante { movimiento?.comprobante?? "-" }
                    </h2>

                    <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-600">
                        <span>
                            Fecha: <strong>{ formatDate(movimiento) }</strong>
                        </span>

                        { transaccion && (
                            <span>
                                Transacción: <strong>{ transaccion }</strong>
                            </span>
                        )}

                        <span>
                            Referencia: <strong>{ movimiento?.referencia?? "-" }</strong>
                        </span>
                    </div>

                    <button
                        type="button"
                        className="btn-white-blue h-10 px-4"
                        onClick={ onClose }
                    >
                        Cerrar
                    </button>
                </div>

                { loading? (
                    <Skeleton variant="rectangular" height="300px"/>
                ): (
                    <div className="min-h-0 flex-1 pr-2 [&_.MuiTableContainer-root]:max-h-[calc(90vh-180px)]">
                    <CustomTableContainer data={ data }>
                        <CustomTableHead>
                            <TableRow>
                                { COLUMNS_DETALLE_MOVIMIENTOS_CONTABLES.map((column) => (
                                    <CustomTableCell key={ column.key } align="center">
                                        { column.label }
                                    </CustomTableCell>
                                ))};
                            </TableRow>
                        </CustomTableHead>

                        <CustomTableBody>

                            { data.map((row, index) => (
                                <TableRow key={`${ row.contador }-${ row.cuentaContable }-${ row.referencia }-${ index }`}>
                                    <CustomTableCell align="center">
                                        { row.cuentaContable }
                                    </CustomTableCell>
                                    <CustomTableCell align="center">
                                        { row.descripcion }
                                    </CustomTableCell>
                                    <CustomTableCell align="center">
                                        { row.debitoCredito === "D"? formatAmount(row.monto): "-" }
                                    </CustomTableCell>
                                    <CustomTableCell align="center">
                                        { row.debitoCredito === "H"? formatAmount(row.monto): "-" }
                                    </CustomTableCell>
                                    <CustomTableCell align="center">
                                        { formatAmount(row.tipoCambio) }
                                    </CustomTableCell>
                                </TableRow>
                            ))};

                            <TableRow>
                                <CustomTableCell align="center"/>
                                <CustomTableCell align="right">
                                    <strong>Totales</strong>
                                </CustomTableCell>
                                <CustomTableCell align="right">
                                    <strong>{ formatAmount(totalDebe) }</strong>
                                </CustomTableCell>
                                <CustomTableCell align="right">
                                    <strong>{ formatAmount(totalHaber) }</strong>
                                </CustomTableCell>
                                <CustomTableCell align="center"/>
                            </TableRow>

                        </CustomTableBody>
                    </CustomTableContainer>

                    <div className="mt-4">
                        <Chip
                            label={
                                cuadra?
                                    `El DEBE y HABER cuadran. Diferencia: ${ formatAmount(0) }`:
                                    `El DEBE y HABER no cuadran. Diferencia: ${ formatAmount(Math.abs(diferencia)) }`
                            }
                            color={ cuadra? "success": "error" }
                            variant="filled"
                        />
                    </div>
                    </div>
                )};
            </Box>
        </Modal>
    );
};