import { UndoIcon, WarningIcon } from "@global/icons";
import { CheckAproveIcon } from "@global/icons/CheckAproveIcon";
import { ErrorCloseIcon } from "@global/icons/ErrorCloseIcon";
import { Alert, Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, Grid, Paper, Typography } from "@mui/material";
import { IChargeAllocationReversalResponse } from "modules/bookkeeping/modules/accounting-entries/interface/accounting-entries.interface";

interface ChargeAllocationReversalResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: IChargeAllocationReversalResponse | null;
}

const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat("es-PE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

const formatTime = (ms: number): string => {
  if (ms < 1000) return `${ms} ms`;
  return `${(ms / 1000).toFixed(2)} s`;
};

export const ChargeAllocationReversalResultModal = ({
  isOpen,
  onClose,
  result,
}: ChargeAllocationReversalResultModalProps) => {
  if (!result) return null;

  const isSuccess = result.status === "COMPLETED" || result.status === "SUCCESS";
  const hasWarnings = result.warnings && result.warnings.length > 0;
  const hasErrors = result.errors && result.errors.length > 0;

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1, justifyContent: "center", pt: 3 }}>
        {isSuccess ? (
          <CheckAproveIcon sx={{ fontSize: 48, color: "success.main" }} />
        ) : (
          <ErrorCloseIcon sx={{ fontSize: 48, color: "error.main" }} />
        )}
      </DialogTitle>

      <DialogContent>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
          <Typography 
            variant="h5" 
            fontWeight={600} 
            color={isSuccess ? "success.main" : "error.main"} 
            textAlign="center"
          >
            Extorno de Cargas Inputables {isSuccess ? "ejecutado" : "con errores"}
          </Typography>
          
          <Typography variant="body2" color="text.secondary" textAlign="center">
            El proceso de reversión se completó
          </Typography>

          {/* Info del proceso */}
          <Paper variant="outlined" sx={{ p: 2, width: "100%", bgcolor: "warning.50", borderColor: "warning.200" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <UndoIcon sx={{ color: "warning.main", fontSize: 20 }} />
              <Typography variant="subtitle2" color="warning.dark">
                {result.companyName || `Empresa ${result.companyCode}`}
              </Typography>
            </Box>
            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              <Typography variant="caption" color="text.secondary">
                Período: {result.period}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Librería: {result.library}
              </Typography>
            </Box>
          </Paper>

          {/* Resumen */}
          <Paper variant="outlined" sx={{ p: 2, width: "100%", bgcolor: "grey.50" }}>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary" display="block">
                  Asientos encontrados
                </Typography>
                <Typography variant="body1" fontWeight={600}>
                  {result.entriesFound}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary" display="block">
                  Asientos revertidos
                </Typography>
                <Typography variant="body1" fontWeight={600} color="warning.main">
                  {result.entriesDeleted}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary" display="block">
                  Débitos revertidos
                </Typography>
                <Typography variant="body1" fontWeight={600}>
                  {formatCurrency(result.totalDebitReversed)}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary" display="block">
                  Créditos revertidos
                </Typography>
                <Typography variant="body1" fontWeight={600}>
                  {formatCurrency(result.totalCreditReversed)}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="caption" color="text.secondary" display="block">
                  Duración
                </Typography>
                <Typography variant="body2" fontWeight={500}>
                  {formatTime(result.durationMs)}
                </Typography>
              </Grid>
            </Grid>
          </Paper>

          {/* Job ID */}
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Chip 
              label={`Job: ${result.jobId}`} 
              size="small" 
              variant="outlined"
              sx={{ fontFamily: "monospace", fontSize: "0.75rem" }}
            />
          </Box>

          {/* Warnings */}
          {hasWarnings && (
            <Alert severity="warning" sx={{ width: "100%" }} icon={<WarningIcon />}>
              <Typography variant="body2" fontWeight={500} sx={{ mb: 0.5 }}>
                Advertencias ({result.warnings.length})
              </Typography>
              {result.warnings.map((warn, idx) => (
                <Typography key={idx} variant="caption" display="block">
                  • {warn}
                </Typography>
              ))}
            </Alert>
          )}

          {/* Errores */}
          {hasErrors && (
            <Alert severity="error" sx={{ width: "100%" }}>
              <Typography variant="body2" fontWeight={500} sx={{ mb: 0.5 }}>
                Errores ({result.errors.length})
              </Typography>
              {result.errors.map((err, idx) => (
                <Typography key={idx} variant="caption" display="block">
                  • {err}
                </Typography>
              ))}
            </Alert>
          )}
        </Box>
      </DialogContent>

      <DialogActions sx={{ justifyContent: "center", pb: 3 }}>
        <Button 
          onClick={onClose} 
          variant="contained" 
          color="primary"
          sx={{ minWidth: 200 }}
        >
          Aceptar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ChargeAllocationReversalResultModal;