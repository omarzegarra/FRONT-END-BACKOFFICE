import { Box } from "@mui/material";
import { MetricCard } from "modules/gestion-emisiones/components/inversionista/components/MetricCard";
import { PatrimonioEmisionResponse } from "modules/gestion-emisiones/types/patrimonioPosicion.types";
import { formatMontoConSimbolo } from "modules/gestion-emisiones/utils/format.utils";

const formatByCurrency = (
  emissions: PatrimonioEmisionResponse[],
  field: "valorNominal" | "valorFuturo" | "valorActual",
) => {
  const totals = emissions.reduce<Record<"PEN" | "USD", number>>(
    (current, emission) => ({
      ...current,
      [emission.moneda]: current[emission.moneda] + (emission[field] ?? 0),
    }),
    { PEN: 0, USD: 0 },
  );
  const values = (["PEN", "USD"] as const)
    .filter((currency) => totals[currency] !== 0)
    .map((currency) => formatMontoConSimbolo(totals[currency], currency));
  return values.length ? values.join(" + ") : formatMontoConSimbolo(0, "PEN");
};

export const PatrimonioMetricas = ({
  emisiones,
}: {
  emisiones: PatrimonioEmisionResponse[];
}) => {
  const valorNominal = formatByCurrency(emisiones, "valorNominal");
  const valorFuturo = formatByCurrency(emisiones, "valorFuturo");
  const valorActual = formatByCurrency(emisiones, "valorActual");

  return (
    <Box sx={{ display: "flex", gap: "16px", mb: "24px", flexWrap: "wrap" }}>
      <MetricCard
        label="Posición general"
        value={valorNominal}
        tooltip="Suma del valor nominal de todas las emisiones del patrimonio."
      />
      <MetricCard
        label="Valor futuro"
        value={valorFuturo}
        tooltip="Valor nominal más todos los intereses de los cronogramas válidos."
      />
      <MetricCard
        label="Valor actual"
        value={valorActual}
        tooltip="Valor nominal más los intereses acumulados diariamente hasta hoy."
      />
    </Box>
  );
};
