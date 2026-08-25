import { CustomModal } from "@ui/CustomModal/CustomModal";
import { IReplicarDinamicaResultado } from "../../interface/dinamica-contable.interface";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";

interface Props {
    open: boolean;
    onClose: () => void;
    message?: string;
    result: IReplicarDinamicaResultado | null;
}

const getEstadoClass = (estado: string) => {
    const normalized = estado.toUpperCase();

    if (normalized === "REPLICADO") return "bg-green-50 text-green-700 border-green-200";
    if (normalized === "OMITIDO") return "bg-amber-50 text-amber-700 border-amber-200";
    if (normalized === "ERROR") return "bg-red-50 text-red-700 border-red-200";

    return "bg-gray-50 text-gray-700 border-gray-200";
};

export const ModalResultadoReplicacionTransaccion = ({
    open,
    onClose,
    message,
    result,
}: Props) => {
    if (!result) return null;

    return (
        <CustomModal width="860px" open={open} onClose={onClose}>
            <div className="flex flex-col gap-5 px-3 py-3 text-blue-400">
                <div>
                    <h3 className="text-2xl font-semibold text-blue-400">
                        Replicación finalizada
                    </h3>
                    <p className="mt-1 text-sm text-blue-500">
                        {message ?? "Proceso completado"}
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                        <p className="text-xl font-semibold">{result.totalDestinos}</p>
                        <p className="text-xs font-medium text-blue-500">Destinos</p>
                    </div>
                    <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-green-700">
                        <p className="text-xl font-semibold">{result.replicados}</p>
                        <p className="text-xs font-medium">Replicados</p>
                    </div>
                    <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-700">
                        <p className="text-xl font-semibold">{result.omitidos}</p>
                        <p className="text-xs font-medium">Omitidos</p>
                    </div>
                    <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
                        <p className="text-xl font-semibold">{result.errores}</p>
                        <p className="text-xs font-medium">Errores</p>
                    </div>
                </div>

                <div className="rounded-lg border border-[#E7E8EB] bg-[#F8FAFC] p-4 text-sm">
                    <span className="font-semibold">Origen:</span> {result.patrimonioOrigen}
                    <span className="mx-3">|</span>
                    <span className="font-semibold">TRX:</span> {result.trx}
                    <span className="mx-3">|</span>
                    <span className="font-semibold">Moneda:</span> {result.moneda}
                </div>

                <div className="overflow-hidden rounded-lg border border-[#E7E8EB]">
                    <div className="grid grid-cols-[140px_130px_1fr] bg-blue-50 px-4 py-3 text-sm font-semibold">
                        <span>Patrimonio</span>
                        <span>Estado</span>
                        <span>Mensaje</span>
                    </div>

                    <div className="max-h-[280px] overflow-y-auto">
                        {result.detalle.map((item) => (
                            <div
                                key={`${item.patrimonio}-${item.estado}`}
                                className="grid grid-cols-[140px_130px_1fr] border-t border-[#E7E8EB] px-4 py-3 text-sm"
                            >
                                <span className="font-semibold">{item.patrimonio}</span>
                                <span>
                                    <span className={`rounded-full border px-2 py-1 text-xs font-semibold ${getEstadoClass(item.estado)}`}>
                                        {item.estado}
                                    </span>
                                </span>
                                <span className="text-blue-500">{item.mensaje}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <CustomButton type="button" onClick={onClose}>
                    Aceptar
                </CustomButton>
            </div>
        </CustomModal>
    );
};