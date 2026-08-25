import { Alert, Box, Button, Chip, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, LinearProgress, Paper, Typography } from "@mui/material";
import { IProgresoReplicacion } from "../../interface/replicacion.interface";
import { ReplicacionStep } from "./useReplicacion";

interface ModalReplicacionProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  step: ReplicacionStep;
  progreso: IProgresoReplicacion | null;
  errores: string[];
  cuentaCodigo: string;
  cuentaNombre: string;
}

const StepBadge = ({ step }: { step: ReplicacionStep }) => {
  const config: Record<ReplicacionStep, { label: string; color: 'default' | 'primary' | 'success' | 'error' }> = {
    idle: { label: 'Confirmar', color: 'default' },
    replicando: { label: 'Replicando', color: 'primary' },
    completado: { label: 'Completado', color: 'success' },
    error: { label: 'Error', color: 'error' },
  };

  const { label, color } = config[step];
  return <Chip label={label} color={color} size="small" sx={{ fontWeight: 500 }} />;
};

const ProgresoSection = ({ progreso }: { progreso: IProgresoReplicacion | null }) => {
  return (
    <Paper variant="outlined" sx={{ p: 2, bgcolor: 'grey.50' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <CircularProgress size={20} />
          <Typography variant="body2" color="text.secondary">
            {progreso?.patrimonioActual
              ? `Procesando: ${progreso.patrimonioActual}`
              : 'Iniciando replicación...'}
          </Typography>
        </Box>
        {progreso && (
          <Typography variant="h6" fontWeight={600}>
            {progreso.porcentaje}%
          </Typography>
        )}
      </Box>

      <LinearProgress
        variant={progreso ? 'determinate' : 'indeterminate'}
        value={progreso?.porcentaje || 0}
        sx={{ height: 8, borderRadius: 4, mb: 1 }}
      />

      { progreso && (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
          <Typography variant="caption" color="text.secondary">
            Patrimonios: {progreso.ok + progreso.error} / {progreso.totalPatrimonios}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Exitosos: {progreso.ok} | Fallidos: {progreso.error} | Omitidos: {progreso.omitidos}
          </Typography>
        </Box>
      )}
    </Paper>
  );
};

const ConfirmSection = ({ cuentaCodigo, cuentaNombre }: { cuentaCodigo: string; cuentaNombre: string }) => (
  <Paper variant="outlined" sx={{ p: 2, bgcolor: 'grey.50' }}>
    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
      ¿Desea replicar la siguiente cuenta maestra a todos los patrimonios?
    </Typography>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Typography variant="h6" fontWeight={600}>
        {cuentaCodigo}
      </Typography>
      <Typography variant="body1" color="text.secondary">
        {cuentaNombre}
      </Typography>
    </Box>
    <Alert severity="info" sx={{ mt: 2 }}>
      Esta acción creará o actualizará la cuenta en el plan contable de cada patrimonio configurado.
    </Alert>
  </Paper>
);

const CompletadoSection = ({ progreso }: { progreso: IProgresoReplicacion | null }) => (
  <Box sx={{ textAlign: 'center', py: 4 }}>
    <Box
      sx={{
        width: 80,
        height: 80,
        borderRadius: '50%',
        bgcolor: 'success.100',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        mx: 'auto',
        mb: 2,
      }}
    >
      <Typography variant="h4">✓</Typography>
    </Box>
    <Typography variant="h6" fontWeight={600} sx={{ mb: 1 }}>
      Replicación Completada
    </Typography>
    {progreso && (
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3, mt: 2 }}>
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h5" fontWeight={600} color="success.main">
            {progreso.ok}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Exitosos
          </Typography>
        </Box>
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h5" fontWeight={600} color="error.main">
            {progreso.error}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Fallidos
          </Typography>
        </Box>
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h5" fontWeight={600} color="warning.main">
            {progreso.omitidos}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Omitidos
          </Typography>
        </Box>
      </Box>
    )}
  </Box>
);

const ErrorSection = ({ errores }: { errores: string[] }) => (
  <Box>
    <Alert severity="error" sx={{ mb: 2 }}>
      <Typography variant="body2" fontWeight={500}>
        Error en la replicación
      </Typography>
    </Alert>
    {errores.length > 0 && (
      <Paper variant="outlined" sx={{ p: 2, maxHeight: 200, overflowY: 'auto' }}>
        <Typography variant="subtitle2" sx={{ mb: 1 }}>
          Detalle de errores:
        </Typography>
        {errores.map((error, index) => (
          <Typography key={index} variant="body2" color="error" sx={{ mb: 0.5 }}>
            • {error}
          </Typography>
        ))}
      </Paper>
    )}
  </Box>
);

export const ModalReplicacion = ({
  open,
  onClose,
  onConfirm,
  step,
  progreso,
  errores,
  cuentaCodigo,
  cuentaNombre,
}: ModalReplicacionProps) => {
  const isProcessing = step === 'replicando';
  const isTerminal = step === 'completado' || step === 'error';

  const getTitle = () => {
    switch (step) {
      case 'idle':
        return 'Confirmar Replicación';
      case 'replicando':
        return 'Replicando Cuenta';
      case 'completado':
        return 'Replicación Completada';
      case 'error':
        return 'Error en Replicación';
      default:
        return 'Replicación de Cuenta';
    }
  };

  return (
    <Dialog
      open={open}
      onClose={isTerminal || step === 'idle' ? onClose : undefined}
      maxWidth="sm"
      fullWidth
      PaperProps={{ sx: { maxHeight: '85vh' } }}
    >
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {isProcessing && <CircularProgress size={20} />}
          {getTitle()}
        </Box>
        <StepBadge step={step} />
      </DialogTitle>

      <DialogContent dividers>
        {step === 'idle' && (
          <ConfirmSection cuentaCodigo={cuentaCodigo} cuentaNombre={cuentaNombre} />
        )}

        {step === 'replicando' && <ProgresoSection progreso={progreso} />}

        {step === 'completado' && <CompletadoSection progreso={progreso} />}

        {step === 'error' && <ErrorSection errores={errores} />}
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        {step === 'idle' && (
          <>
            <Button onClick={onClose} color="inherit">
              Cancelar
            </Button>
            <Button onClick={onConfirm} variant="contained" color="primary">
              Confirmar Replicación
            </Button>
          </>
        )}

        {isProcessing && (
          <Button onClick={onClose} color="inherit" variant="outlined">
            Cerrar y continuar en segundo plano
          </Button>
        )}

        {isTerminal && (
          <Button onClick={onClose} variant="contained" color="primary">
            Cerrar
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};