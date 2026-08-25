"use client";

import { useRouter } from "next/navigation";
import { useEmisionDetalleQuery } from "modules/gestion-emisiones/hooks/queries/useEmisionDetalleQuery";
import { useInversionistasPorNemonicoQuery } from "modules/gestion-emisiones/hooks/queries/useInversionistasPorNemonicoQuery";

interface Params {
  nemonico: string;
  codigoPatrimonio: string;
}

export const usePatrimonioInversionistasPage = ({
  nemonico,
  codigoPatrimonio,
}: Params) => {
  const router = useRouter();
  const { data: emisionDetalle } = useEmisionDetalleQuery(nemonico);
  const { data: inversionistas = [], isLoading } =
    useInversionistasPorNemonicoQuery(nemonico);

  const monedaDetalle = String(emisionDetalle?.moneda ?? "").toUpperCase();
  const esDolaresDetalle =
    monedaDetalle.includes("DOLAR") ||
    monedaDetalle === "USD" ||
    monedaDetalle === "2";
  const esSolesDetalle =
    monedaDetalle.includes("SOL") ||
    monedaDetalle === "PEN" ||
    monedaDetalle === "1";
  const nemoNorm = nemonico.trim().toUpperCase();
  const moneda: "PEN" | "USD" = esDolaresDetalle
    ? "USD"
    : esSolesDetalle
      ? "PEN"
      : nemoNorm.startsWith("PEUSD")
        ? "USD"
        : "PEN";

  const onBack = () =>
    router.push(
      `/intranet/gestion-emisiones/patrimonios/${encodeURIComponent(codigoPatrimonio)}`,
    );

  const onSelectCupones = (codCliente: number | null) => {
    if (!codCliente) return;
    router.push(
      `/intranet/gestion-emisiones/patrimonios/${encodeURIComponent(codigoPatrimonio)}/${encodeURIComponent(nemonico)}/inversionistas/${codCliente}/cupon`,
    );
  };

  return {
    nemonico,
    codigoPatrimonio,
    moneda,
    inversionistas,
    isLoading,
    onBack,
    onSelectCupones,
  };
};
