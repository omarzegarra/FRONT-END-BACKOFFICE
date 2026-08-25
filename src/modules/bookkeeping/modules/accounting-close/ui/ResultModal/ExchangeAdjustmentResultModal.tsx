import { HomeIcon } from "@global/icons";
import { CheckAproveIcon } from "@global/icons/CheckAproveIcon";
import { ErrorCloseIcon } from "@global/icons/ErrorCloseIcon";
import { Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, Grid, Paper, Typography } from "@mui/material";

interface ExchangeAdjustmentSummary {
  totalAccounts: number;
  accountsWithAdjustment: number;
  accountsWithoutAdjustment: number;
  totalEntriesGenerated: number;
  totalDebit: number;
  totalCredit: number;
  difference: number;
  resultType: string;
  saved: boolean;
}

interface ExchangeAdjustmentResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: ExchangeAdjustmentSummary | null;
}

const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat("es-PE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

export const ExchangeAdjustmentResultModal = ({
  isOpen,
  onClose,
  result,
}: ExchangeAdjustmentResultModalProps) => {
  if (!result) return null;

  const isGain = result.resultType === "GAIN";
  const isNeutral = result.resultType === "NEUTRAL";

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1, justifyContent: "center", pt: 3 }}>
        <CheckAproveIcon sx={{ fontSize: 48, color: "success.main" }} />
      </DialogTitle>

      <DialogContent>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
          <Typography variant="h5" fontWeight={600} color="success.main" textAlign="center">
            Ajuste de Tipo de Cambio ejecutado
          </Typography>
          
          <Typography variant="body2" color="text.secondary" textAlign="center">
            El proceso se completó correctamente
          </Typography>

          {/* Resumen principal */}
          <Paper variant="outlined" sx={{ p: 2, width: "100%", bgcolor: "grey.50", mt: 1 }}>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary" display="block">
                  Total cuentas
                </Typography>
                <Typography variant="body1" fontWeight={600}>
                  {result.totalAccounts}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary" display="block">
                  Cuentas ajustadas
                </Typography>
                <Typography variant="body1" fontWeight={600}>
                  {result.accountsWithAdjustment}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary" display="block">
                  Asientos generados
                </Typography>
                <Typography variant="body1" fontWeight={600}>
                  {result.totalEntriesGenerated}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary" display="block">
                  Total Débito
                </Typography>
                <Typography variant="body1" fontWeight={600}>
                  {formatCurrency(result.totalDebit)}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary" display="block">
                  Total Crédito
                </Typography>
                <Typography variant="body1" fontWeight={600}>
                  {formatCurrency(result.totalCredit)}
                </Typography>
              </Grid>
            </Grid>
          </Paper>

          {/* Resultado */}
          <Paper 
            variant="outlined" 
            sx={{ 
              p: 2, 
              width: "100%", 
              bgcolor: isNeutral ? "grey.100" : isGain ? "success.50" : "error.50",
              borderColor: isNeutral ? "grey.300" : isGain ? "success.200" : "error.200",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                {isNeutral ? (
                  <HomeIcon sx={{ color: "grey.600" }} />
                ) : isGain ? (
                  <CheckAproveIcon sx={{ color: "success.main" }} />
                ) : (
                  <ErrorCloseIcon sx={{ color: "error.main" }} />
                )}
                <Box>
                  <Typography variant="caption" color="text.secondary" display="block">
                    Diferencia
                  </Typography>
                  <Typography 
                    variant="h6" 
                    fontWeight={600}
                    color={isNeutral ? "text.primary" : isGain ? "success.main" : "error.main"}
                  >
                    {formatCurrency(Math.abs(result.difference))}
                  </Typography>
                </Box>
              </Box>
              <Chip
                label={isNeutral ? "Neutral" : isGain ? "Ganancia" : "Pérdida"}
                color={isNeutral ? "default" : isGain ? "success" : "error"}
                size="small"
              />
            </Box>
          </Paper>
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

export default ExchangeAdjustmentResultModal;