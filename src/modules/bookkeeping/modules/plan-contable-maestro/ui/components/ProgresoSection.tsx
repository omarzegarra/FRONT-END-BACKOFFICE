import { LinearProgress, Paper } from "@mui/material";
import { IProgresoResponse, SincronizacionStep } from "../../interface/sincronizacion.interface";

const isProcessingStep = (step: SincronizacionStep) => step === "extraccion" || step === "analisis" || step === "migracion";

const LABEL: Record<string, string> = {
    extraccion: "Extrayendo cuentas de los planes contables",
    extraccion_completada: "Extracción completada",
    analisis: "Analizando cuentas extraídas",
    decisiones: "Análisis completado",
    migracion: "Migrando cuentas aprobadas al maestro",
    completado: "Migración completada",
};

interface ProgresoSectionProps {
    progreso: IProgresoResponse | null;
    step: SincronizacionStep;
}

export const ProgresoSection = ({ progreso, step }: ProgresoSectionProps) => {

    if (!isProcessingStep(step) && !progreso) return null;

    return (
        <Paper variant="outlined" sx={{ p: 2 }}>
            <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-blue-400">{LABEL[step] ?? "Procesando sincronización"}</p>
                <p className="text-sm font-semibold text-gray-700">{progreso?.porcentaje ?? 0}%</p>
            </div>
            <LinearProgress
                variant={progreso ? "determinate" : "indeterminate"}
                value={progreso?.porcentaje ?? 0}
                sx={{ height: 8, borderRadius: 4, mt: 1.5 }}
            />
            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-600">
                <span>Procesados: {progreso?.procesados ?? 0}</span>
                <span>-</span>
                <span>Total: {progreso?.totalElementos ?? 0}</span>
                <span>-</span>
                <span>OK: {progreso?.exitosos ?? 0}</span>
                <span>-</span>
                <span>Error: {progreso?.fallidos ?? 0}</span>
                <span>-</span>
                <span>Actual: {progreso?.elementoActual ?? "-"}</span>
            </div>
        </Paper>
    );
};