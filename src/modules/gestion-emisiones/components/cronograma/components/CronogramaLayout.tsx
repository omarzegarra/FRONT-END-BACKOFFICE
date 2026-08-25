"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Box, Typography, Button, IconButton, Alert } from "@mui/material";
import { DownloadArrowIcon } from "@global/icons";
import { Breadcrumb } from "modules/gestion-emisiones/shared/Breadcrumb";
import { CronogramaSummaryCards } from "./CronogramaSummaryCards";
import { CronogramaTable } from "./CronogramaTable";
import { useParams } from "next/navigation";
import {
  CronogramaVersion,
  RegistrarPagoCuotaRequest,
} from "modules/gestion-emisiones/types/cronograma.types";
import { adaptCronogramaConsolidado } from "modules/gestion-emisiones/adapters/cronograma.adapter";
import { DownloadCronogramaModal } from "modules/gestion-emisiones/shared/DownloadCronogramaModal";
import { CronogramaVersionSelector } from "modules/gestion-emisiones/shared/CronogramaVersionSelector";
import { ArrowBackIcon } from "@global/icons/ArrowBackIcon";

type CronogramaPeriodRow = ReturnType<
  typeof adaptCronogramaConsolidado
>[number];

interface Props {
  emisionName: string;
  nemonico: string;
  usuario: string;
  onBack: () => void;
  emisionEstado?: string;
  summaryData: {
    moneda: string;
    cantidadValores: number;
    fechaInicio: string;
    fechaFin: string;
  };
  periods: CronogramaPeriodRow[];
  periodsOriginal?: CronogramaPeriodRow[] | null;
  onRegisterPayment: (
    payload: RegistrarPagoCuotaRequest | RegistrarPagoCuotaRequest[],
  ) => Promise<boolean>;
  isRegisteringPago?: boolean;
  flagReprogramado: string;
  monedaComision?: string;
  tieneComisionAdministrativa?: boolean;
  versiones?: CronogramaVersion[];
}

export const CronogramaLayout = ({
  emisionName,
  nemonico,
  usuario,
  onBack,
  emisionEstado,
  summaryData,
  periods,
  periodsOriginal,
  onRegisterPayment,
  isRegisteringPago = false,
  flagReprogramado,
  monedaComision,
  tieneComisionAdministrativa = true,
  versiones = [],
}: Props) => {
  const pathName = useParams();
  const patrimonio = pathName.patrimonioSlug as string;
  const versionesDisponibles = useMemo(() => {
    if (versiones.length) return versiones;
    return [
      {
        version: 0,
        serie: "",
        estado: "VIGENTE" as const,
        fechaInicio: summaryData.fechaInicio,
        fechaFin: summaryData.fechaFin,
        cantidadCuotas: periods.length,
      },
    ];
  }, [
    periods.length,
    summaryData.fechaFin,
    summaryData.fechaInicio,
    versiones,
  ]);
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

  const datesFromActive = useMemo(() => {
    if (!activePeriods.length) return null;
    return {
      fechaInicio: activePeriods[0].fecha,
      fechaFin: activePeriods[activePeriods.length - 1].fecha,
    };
  }, [activePeriods]);

  return (
    <Box sx={{ minHeight: "100vh" }}>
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
              label: "Emisiones",
              href: "/intranet/gestion-emisiones/emisiones",
            },
            {
              label: patrimonio,
              href: `/intranet/gestion-emisiones/emisiones/${patrimonio}`,
            },
            { label: "Cronograma" },
          ]}
        />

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
              "&:hover": { borderColor: "#D0D5DD", backgroundColor: "#F9FAFB" },
            }}
          >
            Descargar
          </Button>
        </Box>
      </Box>

      <Box>
        <CronogramaSummaryCards
          {...summaryData}
          fechaInicio={datesFromActive?.fechaInicio ?? summaryData.fechaInicio}
          fechaFin={datesFromActive?.fechaFin ?? summaryData.fechaFin}
        />

        <CronogramaVersionSelector
          versiones={versionesDisponibles}
          value={versionSeleccionada}
          onChange={setVersionSeleccionada}
        />
        {!esVersionVigente && (
          <Alert severity="warning" sx={{ mb: "16px", fontSize: "13px" }}>
            Este cronograma fue reemplazado por una reprogramación posterior.
            Las cuotas mostradas no pueden ser pagadas.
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
            hideActionColumn={!esVersionVigente}
            hideCommissionColumns={!tieneComisionAdministrativa}
            emisionEstado={emisionEstado}
            moneda={summaryData.moneda}
            monedaComision={monedaComision}
          />
        </Box>
      </Box>

      <DownloadCronogramaModal
        open={isDownloadModalOpen}
        onClose={() => setIsDownloadModalOpen(false)}
        nemonico={nemonico}
        flagReprogramado={flagReprogramado}
        usuario={usuario}
        versionSeleccionada={versionSeleccionada}
        versiones={versionesDisponibles}
      />
    </Box>
  );
};
