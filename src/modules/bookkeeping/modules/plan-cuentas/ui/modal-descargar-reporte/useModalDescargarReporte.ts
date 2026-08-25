import { useState } from "react"
import { PlanCuentasReportType } from "../../interface/planCuentas.interface";

export const useModalDescargarReporte = () => {
    const [ tipoSeleccionado, setTipoSeleccionado ] = useState<PlanCuentasReportType | "">("");

    const handleSelectTipo = (tipo: PlanCuentasReportType) => setTipoSeleccionado(tipo);
    const handleReset = () => setTipoSeleccionado("");
    const canConfirmar = tipoSeleccionado !== "";

    return {
        tipoSeleccionado,
        handleSelectTipo,
        handleReset,
        canConfirmar
    };
};