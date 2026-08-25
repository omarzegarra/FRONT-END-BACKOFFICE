"use client";
import { useMemo } from "react";
import { CronogramaLayout } from "../components/CronogramaLayout";
import { useCronogramaDashboard } from "modules/gestion-emisiones/hooks/features/useCronogramaDashboard";
import { useCronogramaHistoricoQuery } from "modules/gestion-emisiones/hooks/queries/useCronogramaHistoricoQuery";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { adaptCronogramaConsolidado } from "modules/gestion-emisiones/adapters/cronograma.adapter";
import { useCronogramaVersionesQuery } from "modules/gestion-emisiones/hooks/queries/useCronogramaVersionesQuery";

interface Props {
  patrimonioSlug: string;
  emisionId: string;
}

export const CronogramaDashboardContainer = ({
  patrimonioSlug,
  emisionId,
}: Props) => {
  const {
    emision,
    periods,
    isLoading,
    isRegisteringPago,
    handleBack,
    handleRegisterPayment,
    moneda,
    monedaComision,
    tieneComisionAdministrativa,
  } = useCronogramaDashboard(patrimonioSlug, emisionId);

  const { data: historicoRaw = [] } = useCronogramaHistoricoQuery(emisionId);
  const { data: versiones = [] } = useCronogramaVersionesQuery(emisionId);
  const usuario = useAuthStore((state) => state.user);

  const periodsOriginal = useMemo(() => {
    if (!historicoRaw?.length) return null;
    return adaptCronogramaConsolidado(historicoRaw, moneda, monedaComision);
  }, [historicoRaw, moneda, monedaComision]);
  const versionesReprogramadas =
    emision?.flagReprogramado === "1" ? versiones : [];

  if (isLoading || !emision) return null;

  return (
    <CronogramaLayout
      emisionName={emision.emision}
      nemonico={emision.emision}
      usuario={usuario ?? ""}
      onBack={handleBack}
      onRegisterPayment={handleRegisterPayment}
      isRegisteringPago={isRegisteringPago}
      emisionEstado={emision.estado}
      summaryData={{
        moneda: emision.moneda,
        cantidadValores: emision.valores,
        fechaInicio: emision.fechaEmision,
        fechaFin: emision.fechaVcto,
      }}
      periods={periods}
      periodsOriginal={periodsOriginal}
      flagReprogramado={emision.flagReprogramado}
      monedaComision={monedaComision}
      tieneComisionAdministrativa={tieneComisionAdministrativa}
      versiones={versionesReprogramadas}
    />
  );
};
