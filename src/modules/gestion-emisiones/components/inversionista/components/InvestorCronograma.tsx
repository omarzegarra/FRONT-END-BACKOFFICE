"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Box, Typography, Button, IconButton, Alert } from "@mui/material";
import { useSearchParams } from "next/navigation";
import { DownloadArrowIcon } from "@global/icons";
import { Breadcrumb } from "modules/gestion-emisiones/shared/Breadcrumb";
import { CronogramaTable } from "modules/gestion-emisiones/components/cronograma/components/CronogramaTable";
import { DownloadCronogramaModal } from "modules/gestion-emisiones/shared/DownloadCronogramaModal";
import { CronogramaVersionSelector } from "modules/gestion-emisiones/shared/CronogramaVersionSelector";
import { adaptCronogramaConsolidado } from "modules/gestion-emisiones/adapters/cronograma.adapter";
import type {
  CronogramaVersion,
  RegistrarPagoCuotaRequest,
} from "modules/gestion-emisiones/types/cronograma.types";
import { ArrowBackIcon } from "@global/icons/ArrowBackIcon";

type CronogramaPeriodRow = ReturnType<
  typeof adaptCronogramaConsolidado
>[number];

interface Props {
  investorId: string;
  investorName: string;
  nemonico: string;
  emisionLabel: string;
  periods: CronogramaPeriodRow[];
  periodsOriginal?: CronogramaPeriodRow[] | null;
  flagReprogramado: string;
  moneda: string;
  monedaComision: string;
  usuario: string;
  emisionEstado?: string;
  onRegisterPayment: (payload: RegistrarPagoCuotaRequest) => Promise<boolean>;
  isRegisteringPago?: boolean;
  onBack: () => void;
  versiones?: CronogramaVersion[];
  cantidadValoresInversionista: number;
}

export const InvestorCronograma = ({
  investorId,
  investorName,
  nemonico,
  emisionLabel,
  periods,
  periodsOriginal,
  flagReprogramado,
  moneda,
  monedaComision,
  usuario,
  emisionEstado,
  onRegisterPayment,
  isRegisteringPago = false,
  onBack,
  versiones = [],
  cantidadValoresInversionista,
}: Props) => {
  const versionesDisponibles = useMemo(() => {
    if (versiones.length) return versiones;
    return [
      {
        version: 0,
        serie: "",
        estado: "VIGENTE" as const,
        fechaInicio: "",
        fechaFin: "",
        cantidadCuotas: periods.length,
      },
    ];
  }, [periods.length, versiones]);
  const [versionSeleccionada, setVersionSeleccionada] = useState(
    versionesDisponibles.find((item) => item.estado === "VIGENTE")?.version ??
      0,
  );
  const versionInicializada = useRef(false);
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const versionActual =
    versionesDisponibles.find((item) => item.version === versionSeleccionada) ??
    versionesDisponibles[0];
  const esVersionVigente = versionActual?.estado === "VIGENTE";
  useEffect(() => {
    if (versionInicializada.current || !versionesDisponibles.length) return;
    const vigente = versionesDisponibles.find(
      (item) => item.estado === "VIGENTE",
    );
    setVersionSeleccionada(vigente?.version ?? versionesDisponibles[0].version);
    versionInicializada.current = true;
  }, [versionesDisponibles]);
  const activePeriods = esVersionVigente
    ? periods
    : (periodsOriginal ?? []).filter(
        (period) =>
          String(period.raw?.seri ?? "").trim() ===
          String(versionActual?.serie ?? "").trim(),
      );
  const searchParams = useSearchParams();
  const isReadonly = searchParams.get("readonly") === "1";

  return (
    <Box sx={{ minHeight: "100vh" }}>
      {/* ── Cabecera con breadcrumb + título + botón Descargar (solo en modo vista) ── */}
      <Box
        sx={{
          backgroundColor: "white",
          borderBottom: "1px solid #E4E7EC",
          borderRadius: "10px",
          mb: "24px",
        }}
      >
        <Breadcrumb
          items={[
            {
              label: "Gestión de Emisiones",
              href: "/intranet/gestion-emisiones",
            },
            {
              label: "Inversionista",
              href: "/intranet/gestion-emisiones/inversionista",
            },
            {
              label: investorName,
              href: `/intranet/gestion-emisiones/inversionista/${investorId}`,
            },
            {
              label: nemonico,
              href: `/intranet/gestion-emisiones/inversionista/${investorId}/${nemonico}/detalle`,
            },
            { label: "Cronograma" },
          ]}
        />

        {/* Título + botón Descargar — mismo estilo que CronogramaLayout */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: "24px",
            py: "16px",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <IconButton onClick={onBack} sx={{ color: "#14205B", p: 0 }}>
              <ArrowBackIcon />
            </IconButton>
            <Typography
              variant="h1"
              sx={{ fontSize: "28px", fontWeight: 700, color: "#14205B" }}
            >
              Cronograma
            </Typography>
          </Box>

          {isReadonly && (
            <Button
              variant="outlined"
              startIcon={<DownloadArrowIcon sx={{ color: "#1164E7" }} />}
              onClick={() => setIsDownloadModalOpen(true)}
              sx={{
                textTransform: "none",
                borderRadius: "8px",
                borderColor: "#D0D5DD",
                color: "#344054",
                fontWeight: 600,
                "&:hover": {
                  borderColor: "#D0D5DD",
                  backgroundColor: "#F9FAFB",
                },
              }}
            >
              Descargar
            </Button>
          )}
        </Box>
      </Box>

      <CronogramaVersionSelector
        versiones={versionesDisponibles}
        value={versionSeleccionada}
        onChange={setVersionSeleccionada}
      />
      {!esVersionVigente && (
        <Alert severity="warning" sx={{ mb: "16px", fontSize: "13px" }}>
          Este cronograma fue reemplazado por una reprogramación posterior. Las
          cuotas mostradas ya no están vigentes.
        </Alert>
      )}
      <Box sx={{ mt: "24px" }}>
        <CronogramaTable
          periods={activePeriods}
          nemonico={nemonico}
          usuario={usuario}
          onRegisterPayment={onRegisterPayment}
          isRegisteringPago={isRegisteringPago}
          variant="full"
          hideActionColumn={isReadonly || !esVersionVigente}
          hideCommissionColumns
          hideTotalStatus
          emisionEstado={emisionEstado}
          moneda={moneda}
          monedaComision={monedaComision}
        />
      </Box>

      {isReadonly && (
        <DownloadCronogramaModal
          open={isDownloadModalOpen}
          onClose={() => setIsDownloadModalOpen(false)}
          nemonico={nemonico}
          flagReprogramado={flagReprogramado}
          usuario={usuario}
          vistaInversionista
          ccli01={investorId}
          cantidadValoresInversionista={cantidadValoresInversionista}
          versionSeleccionada={versionSeleccionada}
          versiones={versionesDisponibles}
        />
      )}
    </Box>
  );
};
