import { Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid, Paper, Typography } from "@mui/material";
import { ChargeAllocationResponse, ChargeDetailedEntry } from "../../interface/accounting-close.interface";
import { CheckAproveIcon } from "@global/icons/CheckAproveIcon";
import { ErrorCloseIcon } from "@global/icons/ErrorCloseIcon";
import { ReceiptEditIcon } from "@global/icons";

// Tipo union para aceptar ambas respuestas
type ChargeAllocationResult = ChargeDetailedEntry | ChargeAllocationResponse;

// Helper para detectar si es respuesta individual (ChargeDetailedEntry)
const isIndividualResult = (result: ChargeAllocationResult): result is ChargeDetailedEntry => {
  return 'codEmpresa' in result && !('resultadosPorEmpresa' in result);
};

// Helper para normalizar la respuesta a ChargeDetailedEntry
const normalizeResult = (result: ChargeAllocationResult): ChargeDetailedEntry | null => {
  if (isIndividualResult(result)) {
    return result;
  }
  // Si es masivo, tomar el primer resultado
  return result.resultadosPorEmpresa?.[0] || null;
};

interface ChargeAllocationResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: ChargeAllocationResult | null;
}

const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat("es-PE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

export const ChargeAllocationResultModal = ({
  isOpen,
  onClose,
  result: rawResult,
}: ChargeAllocationResultModalProps) => {
  if (!rawResult) return null;

  // Normalizar el resultado
  const result = normalizeResult(rawResult);
  if (!result) return null;

  const isSuccess = result.procesoExitoso;
  const hasData = result.totalMovimientosProcesados > 0 || result.totalAsientosGenerados > 0;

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
            Cargas Inputables {isSuccess ? "ejecutado" : "con errores"}
          </Typography>
          
          <Typography variant="body2" color="text.secondary" textAlign="center">
            {result.mensaje}
          </Typography>

          {/* Info de empresa y período */}
          <Paper variant="outlined" sx={{ p: 2, width: "100%", bgcolor: "primary.50", borderColor: "primary.200" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <ReceiptEditIcon sx={{ color: "primary.main", fontSize: 20 }} />
              <Typography variant="subtitle2" color="primary.main">
                {result.nombreEmpresa || `Empresa ${result.codEmpresa}`}
              </Typography>
            </Box>
            <Typography variant="caption" color="text.secondary">
              Período: {result.periodo}
            </Typography>
          </Paper>

          {/* Resumen */}
          {hasData && (
            <Paper variant="outlined" sx={{ p: 2, width: "100%", bgcolor: "grey.50" }}>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary" display="block">
                    Movimientos procesados
                  </Typography>
                  <Typography variant="body1" fontWeight={600}>
                    {result.totalMovimientosProcesados}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary" display="block">
                    Asientos generados
                  </Typography>
                  <Typography variant="body1" fontWeight={600}>
                    {result.totalAsientosGenerados}
                  </Typography>
                </Grid>
                {result.totalAsientosOmitidos > 0 && (
                  <Grid item xs={6}>
                    <Typography variant="caption" color="text.secondary" display="block">
                      Asientos omitidos
                    </Typography>
                    <Typography variant="body1" fontWeight={600} color="warning.main">
                      {result.totalAsientosOmitidos}
                    </Typography>
                  </Grid>
                )}
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary" display="block">
                    Total Débitos
                  </Typography>
                  <Typography variant="body1" fontWeight={600}>
                    {formatCurrency(result.totalDebitos)}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary" display="block">
                    Total Créditos
                  </Typography>
                  <Typography variant="body1" fontWeight={600}>
                    {formatCurrency(result.totalCreditos)}
                  </Typography>
                </Grid>
                {result.diferencia !== 0 && (
                  <Grid item xs={6}>
                    <Typography variant="caption" color="text.secondary" display="block">
                      Diferencia
                    </Typography>
                    <Typography 
                      variant="body1" 
                      fontWeight={600}
                      color={result.diferencia > 0 ? "success.main" : "error.main"}
                    >
                      {formatCurrency(result.diferencia)}
                    </Typography>
                  </Grid>
                )}
              </Grid>
            </Paper>
          )}

          {/* Errores */}
          {result.errores && result.errores.length > 0 && (
            <Alert severity="error" sx={{ width: "100%" }}>
              <Typography variant="body2" fontWeight={500} sx={{ mb: 0.5 }}>
                Errores ({result.errores.length})
              </Typography>
              {result.errores.map((err, idx) => (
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

export default ChargeAllocationResultModal;