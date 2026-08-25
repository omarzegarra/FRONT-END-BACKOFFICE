import { useMemo } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  LinearProgress,
  Chip,
  Alert,
  Divider,
  CircularProgress,
  Paper,
  Grid,
} from "@mui/material";
import { ExchangeAdjustmentJobResponse } from "../../interface/accounting-close.interface";
import { CompanyStatus, JobState, ResultType } from "../../interface/exchange-adjustment-job.types";
import { CheckBlueIcon, HomeIcon, WarningIcon } from "@global/icons";
import { ErrorCloseIcon } from "@global/icons/ErrorCloseIcon";
import { CheckAproveIcon } from "@global/icons/CheckAproveIcon";
import TrashIcon from "@global/icons/modules/TrashIcon";
import { useExchangeAdjustmentProgress } from "./useExchangeAdjustmentProgress";



interface ExchangeAdjustmentProgressModalProps {
  isOpen: boolean;
  onClose: () => void;
  jobId: string | null;
  onComplete?: (data: ExchangeAdjustmentJobResponse) => void;
}

const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat("es-PE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

const JobStateBadge = ({ state }: { state: JobState }) => {
  const config: Record<JobState, { label: string; color: "default" | "primary" | "success" | "error" | "warning"; icon: React.ReactNode }> = {
    PENDING: { label: "Pendiente", color: "default", icon: <WarningIcon fontSize="small" /> },
    RUNNING: { label: "Procesando", color: "primary", icon: <CircularProgress size={14} color="inherit" /> },
    COMPLETED: { label: "Completado", color: "success", icon: <CheckBlueIcon fontSize="small" /> },
    FAILED: { label: "Fallido", color: "error", icon: <ErrorCloseIcon fontSize="small" /> },
    CANCELLED: { label: "Cancelado", color: "warning", icon: <WarningIcon fontSize="small" /> },
  };

  const { label, color, icon } = config[state];

  return (
    <Chip
      label={label}
      color={color}
      size="small"
      icon={<>{icon}</>}
      sx={{ fontWeight: 500 }}
    />
  );
};

const ResultTypeIcon = ({ type }: { type: ResultType }) => {
  switch (type) {
    case "GAIN":
      return <CheckAproveIcon sx={{ color: "success.main", fontSize: 20 }} />;
    case "LOSS":
      return <ErrorCloseIcon sx={{ color: "error.main", fontSize: 20 }} />;
    default:
      return <TrashIcon/>;
  }
};

const CompanyStatusCard = ({ company }: { company: CompanyStatus }) => {
  const isRunning = company.state === "RUNNING";
  const isCompleted = company.state === "COMPLETED";
  const isFailed = company.state === "FAILED";

  const getBgColor = () => {
    if (isRunning) return "primary.50";
    if (isCompleted) return "success.50";
    if (isFailed) return "error.50";
    return "grey.50";
  };

  const getBorderColor = () => {
    if (isRunning) return "primary.200";
    if (isCompleted) return "success.200";
    if (isFailed) return "error.200";
    return "grey.200";
  };

  return (
    <Paper
      variant="outlined"
      sx={{
        p: 1.5,
        bgcolor: getBgColor(),
        borderColor: getBorderColor(),
        mb: 1,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <HomeIcon sx={{ fontSize: 18, color: "grey.600" }} />
          <Typography variant="body2" fontWeight={500}>
            {company.companyName || `Empresa ${company.companyCode}`}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            ({company.library})
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <ResultTypeIcon type={company.resultType} />
          <JobStateBadge state={company.state} />
        </Box>
      </Box>

      <LinearProgress
        variant="determinate"
        value={company.progress}
        sx={{ height: 4, borderRadius: 2, mb: 1 }}
      />

      {isCompleted && (
        <Grid container spacing={1} sx={{ mt: 0.5 }}>
          <Grid item xs={6} sm={3}>
            <Typography variant="caption" color="text.secondary">Cuentas:</Typography>{" "}
            <Typography variant="caption" fontWeight={500}>
              {company.processedAccounts}/{company.totalAccounts}
            </Typography>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Typography variant="caption" color="text.secondary">Asientos:</Typography>{" "}
            <Typography variant="caption" fontWeight={500}>{company.entriesGenerated}</Typography>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Typography variant="caption" color="text.secondary">Débito:</Typography>{" "}
            <Typography variant="caption" fontWeight={500}>{formatCurrency(company.totalDebit)}</Typography>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Typography variant="caption" color="text.secondary">Crédito:</Typography>{" "}
            <Typography variant="caption" fontWeight={500}>{formatCurrency(company.totalCredit)}</Typography>
          </Grid>
        </Grid>
      )}

      {isCompleted && company.difference !== 0 && (
        <Typography
          variant="caption"
          fontWeight={500}
          sx={{
            mt: 1,
            display: "block",
            color: company.resultType === "GAIN" ? "success.main" : "error.main",
          }}
        >
          Diferencia: {company.resultType === "LOSS" ? "-" : "+"}
          {formatCurrency(Math.abs(company.difference))}
        </Typography>
      )}

      {isFailed && company.errorMessage && (
        <Alert severity="error" sx={{ mt: 1, py: 0 }} icon={<ErrorCloseIcon fontSize="small" />}>
          <Typography variant="caption">{company.errorMessage}</Typography>
        </Alert>
      )}
    </Paper>
  );
};

export const ExchangeAdjustmentProgressModal = ({
  isOpen,
  onClose,
  jobId,
  onComplete,
}: ExchangeAdjustmentProgressModalProps) => {
  const { jobData, isPolling, error, resetState } = useExchangeAdjustmentProgress({
    jobId: isOpen ? jobId : null,
    pollingInterval: 1500,
    onComplete,
  });

  const handleClose = () => {
    resetState();
    onClose();
  };

  const isTerminalState = jobData?.state && ["COMPLETED", "FAILED", "CANCELLED"].includes(jobData.state);

  const sortedCompanies = useMemo(() => {
    if (!jobData?.companyStatuses) return [];
    
    const order: Record<string, number> = {
      RUNNING: 0,
      PENDING: 1,
      COMPLETED: 2,
      FAILED: 3,
    };
    
    return [...jobData.companyStatuses].sort((a, b) => 
      (order[a.state] ?? 4) - (order[b.state] ?? 4)
    );
  }, [jobData?.companyStatuses]);

  return (
    <Dialog
      open={isOpen}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
      PaperProps={{ sx: { maxHeight: "85vh" } }}
    >
      <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        {isPolling && <CircularProgress size={20} />}
        Progreso del Ajuste por Diferencia de Cambio
      </DialogTitle>

      <DialogContent dividers>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            <Typography variant="body2" fontWeight={500}>Error:</Typography>
            <Typography variant="body2">{error.message}</Typography>
          </Alert>
        )}

        {jobData && (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {/* Job ID */}
            <Typography variant="caption" sx={{ fontFamily: "monospace", bgcolor: "grey.100", px: 1, py: 0.5, borderRadius: 1, alignSelf: "flex-start" }}>
              Job: {jobData.jobId}
            </Typography>

            {/* Progreso general */}
            <Paper variant="outlined" sx={{ p: 2, bgcolor: "grey.50" }}>
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <JobStateBadge state={jobData.state} />
                  <Typography variant="body2" color="text.secondary">
                    {jobData.completedCompanies} de {jobData.totalCompanies} empresas
                  </Typography>
                </Box>
                <Typography variant="h6" fontWeight={600}>
                  {jobData.overallProgress}%
                </Typography>
              </Box>

              <LinearProgress
                variant="determinate"
                value={jobData.overallProgress}
                sx={{ height: 8, borderRadius: 4, mb: 1 }}
              />

              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography variant="caption" color="text.secondary">
                  Tiempo transcurrido: {jobData.elapsedTime}
                </Typography>
                {jobData.state === "RUNNING" && (
                  <Typography variant="caption" color="text.secondary">
                    Tiempo restante: {jobData.estimatedTimeRemaining}
                  </Typography>
                )}
              </Box>
            </Paper>

            {/* Info del tipo de cambio */}
            {jobData.exchangeRateInfo && (
              <Alert severity="info" icon={false}>
                <Typography variant="body2" fontWeight={500}>
                  {jobData.exchangeRateInfo.currencyDescription}
                </Typography>
                <Box sx={{ display: "flex", gap: 3, mt: 0.5 }}>
                  <Typography variant="body2">
                    Compra: {jobData.exchangeRateInfo.purchaseRate}
                  </Typography>
                  <Typography variant="body2">
                    Venta: {jobData.exchangeRateInfo.saleRate}
                  </Typography>
                </Box>
              </Alert>
            )}

            {/* Lista de empresas */}
            <Box>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                Detalle por empresa
              </Typography>
              <Box sx={{ maxHeight: 250, overflowY: "auto", pr: 1 }}>
                {sortedCompanies.map((company) => (
                  <CompanyStatusCard key={company.companyCode} company={company} />
                ))}
              </Box>
            </Box>

            {/* Resumen consolidado */}
            {isTerminalState && jobData.consolidatedSummary && (
              <>
                <Divider />
                <Paper variant="outlined" sx={{ p: 2, bgcolor: "grey.100" }}>
                  <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
                    Resumen Consolidado
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={6} sm={4}>
                      <Typography variant="caption" color="text.secondary" display="block">
                        Total Cuentas
                      </Typography>
                      <Typography variant="body2" fontWeight={600}>
                        {jobData.consolidatedSummary.totalAccounts}
                      </Typography>
                    </Grid>
                    <Grid item xs={6} sm={4}>
                      <Typography variant="caption" color="text.secondary" display="block">
                        Total Asientos
                      </Typography>
                      <Typography variant="body2" fontWeight={600}>
                        {jobData.consolidatedSummary.totalEntries}
                      </Typography>
                    </Grid>
                    <Grid item xs={6} sm={4}>
                      <Typography variant="caption" color="text.secondary" display="block">
                        Total Débito
                      </Typography>
                      <Typography variant="body2" fontWeight={600}>
                        {formatCurrency(jobData.consolidatedSummary.totalDebit)}
                      </Typography>
                    </Grid>
                    <Grid item xs={6} sm={4}>
                      <Typography variant="caption" color="text.secondary" display="block">
                        Total Crédito
                      </Typography>
                      <Typography variant="body2" fontWeight={600}>
                        {formatCurrency(jobData.consolidatedSummary.totalCredit)}
                      </Typography>
                    </Grid>
                    <Grid item xs={6} sm={4}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <CheckBlueIcon sx={{ color: "success.main", fontSize: 18 }} />
                        <Typography variant="caption" color="text.secondary">Ganancia:</Typography>
                        <Typography variant="body2" fontWeight={600}>
                          {jobData.consolidatedSummary.companiesWithGain}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} sm={4}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <CheckBlueIcon sx={{ color: "error.main", fontSize: 18 }} />
                        <Typography variant="caption" color="text.secondary">Pérdida:</Typography>
                        <Typography variant="body2" fontWeight={600}>
                          {jobData.consolidatedSummary.companiesWithLoss}
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </Paper>
              </>
            )}

            {/* Errores */}
            {jobData.errors && jobData.errors.length > 0 && (
              <Alert severity="error">
                <Typography variant="body2" fontWeight={500} sx={{ mb: 0.5 }}>
                  Errores ({jobData.errors.length})
                </Typography>
                {jobData.errors.map((err, idx) => (
                  <Typography key={idx} variant="caption" display="block">
                    • {err}
                  </Typography>
                ))}
              </Alert>
            )}
          </Box>
        )}
      </DialogContent>

      <DialogActions>
        <Button
          onClick={handleClose}
          variant={isTerminalState ? "contained" : "outlined"}
          color={isTerminalState ? "primary" : "inherit"}
        >
          {isTerminalState ? "Cerrar" : "Cerrar y continuar en segundo plano"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ExchangeAdjustmentProgressModal;