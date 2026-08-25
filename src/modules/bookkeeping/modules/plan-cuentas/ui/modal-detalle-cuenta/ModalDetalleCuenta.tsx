import { Dialog, DialogContent, DialogTitle, IconButton, Skeleton } from "@mui/material";
import { IPlanCuentasItem } from "../../interface/planCuentas.interface";
import { CloseIcon } from "@global/icons/CloseIcon";

interface ModalDetalleCuentaProps {
    open: boolean;
    onClose: () => void;
    data: IPlanCuentasItem | null;
    loading?: boolean;
}

const formatSaldo = (value?: number) => {
    return new Intl.NumberFormat("es-PE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(value?? 0);
}

const getSaldosMensuales = (data: IPlanCuentasItem | null) => [
    { mes: "Enero", saldo: data?.sact01 },
    { mes: "Febrero", saldo: data?.sact02 },
    { mes: "Marzo", saldo: data?.sact03 },
    { mes: "Abril", saldo: data?.sact04 },
    { mes: "Mayo", saldo: data?.sact05 },
    { mes: "Junio", saldo: data?.sact06 },
    { mes: "Julio", saldo: data?.sact07 },
    { mes: "Agosto", saldo: data?.sact08 },
    { mes: "Septiembre", saldo: data?.sact09 },
    { mes: "Octubre", saldo: data?.sact10 },
    { mes: "Noviembre", saldo: data?.sact11 },
    { mes: "Diciembre", saldo: data?.sact12 },
    { mes: "Cierre junio", saldo: data?.saldoCierreJunio },
    { mes: "Cierre diciembre", saldo: data?.saldoCierreDiciembre },
];

export const ModalDetalleCuenta = ({
    open,
    onClose,
    data,
    loading = false
}: ModalDetalleCuentaProps) => {

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth PaperProps={{ sx: { maxHeight: "85vh" } }}>
            <DialogTitle>
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h3 className="text-xl font-semibold text-blue-400">
                            Cuenta Contable: <small>{data?.codigoCuenta ?? "Detalle de cuenta"}</small>
                        </h3>
                        <p className="mt-1 text-sm text-gray-600">
                            Nombre: <small>{data?.nombre ?? ""}</small>
                        </p>
                    </div>

                    <IconButton onClick={onClose} size="small">
                        <CloseIcon />
                    </IconButton>
                </div>
            </DialogTitle>

            <DialogContent>
                { loading ? (
                    <Skeleton variant="rectangular" height={420} />
                ) : (
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-3 rounded-lg p-3 text-sm">
                            <div> 
                                <span className="font-semibold text-gray-700">Tipo: </span>
                                {data?.tipo ?? "-"}
                            </div>
                            <div>
                                <span className="font-semibold text-gray-700">Estado: </span>
                                {data?.estado ?? "-"}
                            </div>
                        </div>

                        <div>
                            <h4 className="mb-2 text-sm font-semibold text-blue-400">
                                Saldos Mensuales en Moneda Local            
                            </h4>

                            <div className="overflow-hidden rounded-lg border border-gray-50">
                                <table className="w-full text-sm">
                                    <thead className="bg-blue-900 text-white">
                                        <tr>
                                            <th className="px-4 py-2 text-left font-semibold">Mes</th>
                                            <th className="px-4 py-2 text-right font-semibold">Saldo</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {getSaldosMensuales(data).map((item) => (
                                            <tr key={item.mes} className="border-t border-gray-100">
                                                <td className="px-4 py-2">{item.mes}</td>
                                                <td className="px-4 py-2 text-right tabular-nums">
                                                    {formatSaldo(item.saldo)}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
};