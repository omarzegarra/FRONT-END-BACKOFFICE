import { Alert, Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, Divider, Grid, Paper, Typography } from "@mui/material";
import { EmpresaResultado, InputableChargesResult } from "../../interface/inputable-charges-result.types";
import { HomeIcon, WarningIcon } from "@global/icons";
import { CheckAproveIcon } from "@global/icons/CheckAproveIcon";
import { ErrorCloseIcon } from "@global/icons/ErrorCloseIcon";
import { TimeIcon } from "@mui/x-date-pickers";
import { ChargeAllocationResponse, ChargeDetailedEntry } from "../../interface/accounting-close.interface";

interface InputableChargesResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: ChargeAllocationResponse | null;
}

// Helpers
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

// Componente para cada empresa
const EmpresaResultCard = ({ empresa }: { empresa: ChargeDetailedEntry }) => {
  const isSuccess = empresa.procesoExitoso;
  const hasMovimientos = empresa.totalMovimientosProcesados > 0;

  return (
    <Paper
      variant="outlined"
      sx={{
        p: 1.5,
        bgcolor: isSuccess ? "success.50" : "error.50",
        borderColor: isSuccess ? "success.200" : "error.200",
        mb: 1,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <HomeIcon sx={{ fontSize: 18, color: "grey.600" }} />
          <Typography variant="body2" fontWeight={500}>
            {empresa.nombreEmpresa || `Empresa ${empresa.codEmpresa}`}
          </Typography>
        </Box>
        <Chip
          label={isSuccess ? "Exitoso" : "Fallido"}
          color={isSuccess ? "success" : "error"}
          size="small"
          icon={isSuccess ? <CheckAproveIcon fontSize="small" /> : <ErrorCloseIcon fontSize="small" />}
        />
      </Box>

      {/* Mensaje */}
      <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 1 }}>
        {empresa.mensaje}
      </Typography>

      {/* Detalles si hay movimientos */}
      {hasMovimientos && (
        <Grid container spacing={1} sx={{ mt: 0.5 }}>
          <Grid item xs={6} sm={3}>
            <Typography variant="caption" color="text.secondary">Movimientos:</Typography>{" "}
            <Typography variant="caption" fontWeight={500}>
              {empresa.totalMovimientosProcesados}
            </Typography>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Typography variant="caption" color="text.secondary">Asientos:</Typography>{" "}
            <Typography variant="caption" fontWeight={500}>
              {empresa.totalAsientosGenerados}
            </Typography>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Typography variant="caption" color="text.secondary">Débitos:</Typography>{" "}
            <Typography variant="caption" fontWeight={500}>
              {formatCurrency(empresa.totalDebitos)}
            </Typography>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Typography variant="caption" color="text.secondary">Créditos:</Typography>{" "}
            <Typography variant="caption" fontWeight={500}>
              {formatCurrency(empresa.totalCreditos)}
            </Typography>
          </Grid>
        </Grid>
      )}

      {/* Diferencia si existe */}
      {empresa.diferencia !== 0 && (
        <Typography
          variant="caption"
          fontWeight={500}
          sx={{
            mt: 1,
            display: "block",
            color: empresa.diferencia > 0 ? "success.main" : "error.main",
          }}
        >
          Diferencia: {formatCurrency(empresa.diferencia)}
        </Typography>
      )}

      {/* Errores */}
      {empresa.errores && empresa.errores.length > 0 && (
        <Alert severity="error" sx={{ mt: 1, py: 0 }} icon={<ErrorCloseIcon fontSize="small" />}>
          {empresa.errores.map((err, idx) => (
            <Typography key={idx} variant="caption" display="block">
              • {err}
            </Typography>
          ))}
        </Alert>
      )}

      {/* Info adicional */}
      <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
        <Typography variant="caption" color="text.secondary">
          Período: {empresa.periodo}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Código: {empresa.codEmpresa}
        </Typography>
      </Box>
    </Paper>
  );
};

// Modal principal
export const InputableChargesResultModal = ({
  isOpen,
  onClose,
  result,
}: InputableChargesResultModalProps) => {
  if (!result) return null;

  const allSuccess = result.empresasFallidas === 0;
  const allFailed = result.empresasExitosas === 0;

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{ sx: { maxHeight: "85vh" } }}
    >
      <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        {allSuccess ? (
          <CheckAproveIcon color="success" />
        ) : allFailed ? (
          <ErrorCloseIcon color="error" />
        ) : (
          <WarningIcon color="warning" />
        )}
        Resultado de Cargas Inputables
      </DialogTitle>

      <DialogContent dividers>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {/* Mensaje general */}
          <Alert 
            severity={allSuccess ? "success" : allFailed ? "error" : "warning"}
            icon={false}
          >
            <Typography variant="body2" fontWeight={500}>
              {result.mensajeGeneral}
            </Typography>
          </Alert>

          {/* Resumen general */}
          <Paper variant="outlined" sx={{ p: 2, bgcolor: "grey.50" }}>
            <Grid container spacing={2}>
              <Grid item xs={6} sm={3}>
                <Typography variant="caption" color="text.secondary" display="block">
                  Total Empresas
                </Typography>
                <Typography variant="body1" fontWeight={600}>
                  {result.totalEmpresas}
                </Typography>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <CheckAproveIcon sx={{ color: "success.main", fontSize: 18 }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary" display="block">
                      Exitosas
                    </Typography>
                    <Typography variant="body1" fontWeight={600} color="success.main">
                      {result.empresasExitosas}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <ErrorCloseIcon sx={{ color: "error.main", fontSize: 18 }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary" display="block">
                      Fallidas
                    </Typography>
                    <Typography variant="body1" fontWeight={600} color="error.main">
                      {result.empresasFallidas}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <TimeIcon sx={{ color: "grey.600", fontSize: 18 }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary" display="block">
                      Tiempo Total
                    </Typography>
                    <Typography variant="body1" fontWeight={600}>
                      {formatTime(result.tiempoTotalMs)}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Paper>

          {/* Totales consolidados */}
          {(result.totalMovimientosProcesados > 0 || result.totalAsientosGenerados > 0) && (
            <Paper variant="outlined" sx={{ p: 2, bgcolor: "primary.50", borderColor: "primary.200" }}>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                Totales Consolidados
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6} sm={3}>
                  <Typography variant="caption" color="text.secondary" display="block">
                    Movimientos
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {result.totalMovimientosProcesados}
                  </Typography>
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Typography variant="caption" color="text.secondary" display="block">
                    Asientos
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {result.totalAsientosGenerados}
                  </Typography>
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Typography variant="caption" color="text.secondary" display="block">
                    Total Débitos
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formatCurrency(result.totalDebitosConsolidado)}
                  </Typography>
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Typography variant="caption" color="text.secondary" display="block">
                    Total Créditos
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formatCurrency(result.totalCreditosConsolidado)}
                  </Typography>
                </Grid>
              </Grid>
            </Paper>
          )}

          {/* Lista de empresas */}
          <Box>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              Detalle por Empresa
            </Typography>
            <Box sx={{ maxHeight: 300, overflowY: "auto", pr: 1 }}>
              {result.resultadosPorEmpresa.map((empresa, index) => (
                <EmpresaResultCard key={`${empresa.codEmpresa}-${index}`} empresa={empresa} />
              ))}
            </Box>
          </Box>

          {/* Errores globales */}
          {result.erroresGlobales && result.erroresGlobales.length > 0 && (
            <>
              <Divider />
              <Alert severity="error">
                <Typography variant="body2" fontWeight={500} sx={{ mb: 0.5 }}>
                  Errores Globales ({result.erroresGlobales.length})
                </Typography>
                {result.erroresGlobales.map((err, idx) => (
                  <Typography key={idx} variant="caption" display="block">
                    • {err}
                  </Typography>
                ))}
              </Alert>
            </>
          )}
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} variant="contained" color="primary">
          Cerrar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default InputableChargesResultModal;