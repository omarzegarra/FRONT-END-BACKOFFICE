import { Box, CircularProgress, Typography } from "@mui/material";
import type { TotalesObligacion } from "modules/gestion-emisiones/hooks/queries/useCronogramaTotalesQuery";
import type { SaldoReprogramacion } from "../types/reprogramacion.types";
import { formatCurrency } from "../utils/reprogramacion.utils";

interface Props {
  isLoading: boolean;
  simboloAmortizacion: string;
  simboloComision: string;
  totales: TotalesObligacion;
  saldoInfo: SaldoReprogramacion | null | undefined;
}

const InfoRow = ({ label, value }: { label: string; value: string }) => (
  <Box sx={{ display: "flex", justifyContent: "space-between", py: "6px" }}>
    <Typography sx={{ color: "#667085", fontSize: "14px" }}>{label}</Typography>
    <Typography sx={{ color: "#14205B", fontWeight: 600, fontSize: "14px" }}>
      {value}
    </Typography>
  </Box>
);

export const ReprogramacionResumen = ({
  isLoading,
  simboloAmortizacion,
  simboloComision,
  totales,
  saldoInfo,
}: Props) => (
  <Box
    sx={{
      border: "1px solid #D0D5DD",
      borderRadius: "10px",
      p: "24px",
      mb: "20px",
      textAlign: "center",
    }}
  >
    <Typography
      sx={{ color: "#14205B", fontWeight: 700, fontSize: "16px", mb: "20px" }}
    >
      Resumen de la obligación actual
    </Typography>
    {isLoading ? (
      <Box sx={{ display: "flex", justifyContent: "center", py: "16px" }}>
        <CircularProgress size={24} />
      </Box>
    ) : (
      <>
        <InfoRow
          label="Monto total a reprogramar (amortización + interés pendiente)"
          value={`${simboloAmortizacion} ${formatCurrency(saldoInfo?.saldoObligacionPendiente)}`}
        />
        <InfoRow
          label="Interés vencido pendiente de regularización"
          value={`${simboloAmortizacion} ${formatCurrency(saldoInfo?.interesExigiblePendiente)}`}
        />
        <InfoRow
          label="Interés programado incluido en el monto a reprogramar"
          value={`${simboloAmortizacion} ${formatCurrency(saldoInfo?.interesFuturoPendiente)}`}
        />
        <InfoRow
          label="Comisión administrativa pendiente por trasladar (incluye IGV)"
          value={`${simboloComision} ${formatCurrency(saldoInfo?.saldoComisionPendiente)}`}
        />
        <Box
          sx={{ display: "flex", flexWrap: "wrap", gap: "24px", mt: "12px" }}
        >
          <Typography sx={{ color: "#667085", fontSize: "12px" }}>
            Cuotas totalmente pagadas:{" "}
            <strong>{totales?.cuotasPagadasCount ?? 0}</strong>
          </Typography>
          <Typography sx={{ color: "#667085", fontSize: "12px" }}>
            Cuotas con pago parcial:{" "}
            <strong>{saldoInfo?.cuotasParcialmentePagadasCount ?? 0}</strong>
          </Typography>
          <Typography sx={{ color: "#667085", fontSize: "12px" }}>
            Cuotas sin pago:{" "}
            <strong>
              {Math.max(
                (saldoInfo?.cuotasPendientesCount ??
                  totales?.cuotasPendientesCount ??
                  0) - (saldoInfo?.cuotasParcialmentePagadasCount ?? 0),
                0,
              )}
            </strong>
          </Typography>
        </Box>
      </>
    )}
  </Box>
);
