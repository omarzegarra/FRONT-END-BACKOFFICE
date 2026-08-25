import { cn } from "@global/utils/mergeClasses";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { PlanCuentasReportFormat, PlanCuentasReportType } from "../../interface/planCuentas.interface";
import { useModalDescargarReporte } from "./useModalDescargarReporte";

interface IModalDescargarReporte {
    isOpen: boolean;
    onClose: () => void;
    formato: PlanCuentasReportFormat;
    onConfirm: (tipo: PlanCuentasReportType, formato: PlanCuentasReportFormat) => void;
    onVistaPrevia?: () => void;
}

const OPCIONES: { 
    label: string;
    value: PlanCuentasReportType 
}[] = [
    { label: "Tipo de cuenta", value: "tipo" },
    { label: "Resumen de cuenta mayor", value: "resumenCuentaMayor" },
    { label: "Plan de cuentas", value: "planCuentas" },
    { label: "Estructura jerarquica", value: "estructuraJerarquica" },
    { label: "Saldos Cero", value: "saldoCero" },
    { label: "Cuentas por estado", value: "estado" },
    { label: "Saldos Mensuales", value: "saldosMensuales" },
    { label: "Comparativo cierre", value: "comparativoCierre" },
    { label: "Libro diario", value: "libroDiario" },
];

export const ModalDescargarReporte = ({
    isOpen,
    onClose,
    formato,
    onConfirm,
    onVistaPrevia
}: IModalDescargarReporte) => {

    const { 
        tipoSeleccionado,
        handleSelectTipo,
        handleReset,
        canConfirmar
    } = useModalDescargarReporte();

    const handleClose = () => {
        handleReset();
        onClose();
    };

    const handleConfirmar = () => {
        if (tipoSeleccionado === "") {
            return;
        }
        onConfirm(tipoSeleccionado, formato);
        handleClose();
    };

    return (
        <CustomModal 
            onClose={handleClose}
            open={isOpen}
            width="560px"
        >
            <div className="px-4 py-4">
                <div className="flex justify-center mb-2">
                    <h3 className="font-semibold text-[20px] text-blue-400 lg:text-[28px]">
                        Descargar {formato === "pdf"? "PDF": "Excel"}
                    </h3>
                </div>

                <p className="text-center text-sm text-gray-600 mb-6">
                    Selecciona el tipo de Archivo que deseas descargar:
                </p>

                <div className="grid grid-cols-1 sm:grid-clos-2 gap-x-8 gap-y-4">
                    { OPCIONES.map((op) => (
                        <div key={op.value} className="flex items-center justify-between">
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input 
                                    type="radio" 
                                    name="tipoReporte" 
                                    value={op.value} 
                                    checked={tipoSeleccionado === op.value} 
                                    onChange={ () => handleSelectTipo(op.value) }
                                    className="w-4 h-4 accent-blue-500" 
                                />
                                <span className="text-sm text-black">{ op.label }</span>
                            </label>
                            { op.value === "libroDiario" && tipoSeleccionado === "libroDiario" && (
                                <button
                                    type="button"
                                    className="text-sm text-blue-500 hover:underline"
                                    onClick={onVistaPrevia}
                                >
                                    Vista Previa
                                </button>
                            )}
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-2 gap-4 mt-8">
                    <button className="btn-white-blue h-12 w-full" type="button" onClick={ handleClose }>
                        Cancelar
                    </button>
                    <button
                        className={ cn("btn-blue h-12 w-full") }
                        type="button"
                        disabled={!canConfirmar}
                        onClick={handleConfirmar}
                    >
                        Confirmar
                    </button>
                </div>
            </div>
        </CustomModal>
    );
};