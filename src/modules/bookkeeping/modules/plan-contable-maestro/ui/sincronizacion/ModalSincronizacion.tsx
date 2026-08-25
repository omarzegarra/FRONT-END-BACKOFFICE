import { Alert, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from "@mui/material";
import { DecisionPayload, IPendientesResponse, IProgresoResponse, IResumenResponse, SincronizacionStep } from "../../interface/sincronizacion.interface";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { StepCards } from "../components/StepCards";
import { ProgresoSection } from "../components/ProgresoSection";
import { ResumenCards } from "../components/ResumenCards";
import { PendientesSection } from "../components/PendientesSection";

const isProcessingStep = (step: SincronizacionStep) => step === "extraccion" || step === "analisis" || step === "migracion";

interface ModalSincronizacionProps {
  open: boolean;
  onClose: () => void;
  onReset: () => void;
  step: SincronizacionStep;
  progreso: IProgresoResponse | null;
  resumen: IResumenResponse | null;
  pendientes: IPendientesResponse | null;
  error: string | null;
  tipoDivergencia: string;
  onExtraccion: () => void;
  onAnalisis: () => void;
  onDecision: (payload: DecisionPayload) => Promise<unknown>;
  onSugerirMasivo: () => Promise<unknown>;
  onConfirmarMasivo: (motivo: string) => Promise<unknown>;
  onMigracion: (onComplete?: () => void) => void;
  onTipoDivergenciaChange: (tipoDivergencia: string) => void;
}

export const ModalSincronizacion = ({
  open, 
  onClose, 
  onReset, 
  step, 
  progreso, 
  resumen,
  pendientes, 
  error, 
  tipoDivergencia,
  onExtraccion, 
  onAnalisis, 
  onDecision,
  onSugerirMasivo, 
  onConfirmarMasivo, 
  onMigracion, 
  onTipoDivergenciaChange,
}: ModalSincronizacionProps) => {
  const isProcessing = isProcessingStep(step);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xl" fullWidth>
      <DialogTitle>
        <Typography variant="h6" fontWeight={600}>Sincronización del Plan Contable Maestro</Typography>
      </DialogTitle>

      <DialogContent dividers>
        <div className="space-y-5">
          <StepCards step={step} />

          {error && <Alert severity="error">{error}</Alert>}

          <ProgresoSection progreso={progreso} step={step} />

          <div className="space-y-3">
            <p className="text-sm font-semibold text-gray-700">Resultado de análisis</p>
            <ResumenCards resumen={resumen} />
          </div>

          <PendientesSection
            pendientes={pendientes}
            tipoDivergencia={tipoDivergencia}
            onTipoDivergenciaChange={onTipoDivergenciaChange}
            onSugerirMasivo={onSugerirMasivo}
            onConfirmarMasivo={onConfirmarMasivo}
            onDecision={onDecision}
          />
        </div>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        {isProcessing && <CustomButton variant="outline" onClick={onClose}>Cerrar y continuar en segundo plano</CustomButton>}
        {!isProcessing && step !== "completado" && <CustomButton variant="outline" onClick={onReset}>Cerrar</CustomButton>}
        {step === "idle" && <CustomButton variant="primary" onClick={onExtraccion}>Iniciar extracción</CustomButton>}
        {step === "extraccion_completada" && <CustomButton variant="primary" onClick={onAnalisis}>Iniciar análisis</CustomButton>}
        {step === "decisiones" && ((resumen?.pendientes ?? resumen?.pendientesDecision ?? 0) === 0) && (
          <CustomButton variant="primary" onClick={() => onMigracion()}>Iniciar migración</CustomButton>
        )}
        {step === "completado" && <CustomButton variant="primary" onClick={onReset}>Finalizar</CustomButton>}
      </DialogActions>
    </Dialog>
  );
};