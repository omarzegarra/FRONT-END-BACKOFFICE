"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Box, Typography, Grid, Skeleton } from "@mui/material";
import { useCronogramaVersionesQuery } from "modules/gestion-emisiones/hooks/queries/useCronogramaVersionesQuery";
import { useConfigVersionQuery } from "modules/gestion-emisiones/hooks/queries/useConfigVersionQuery";
import { CronogramaVersionSelector } from "modules/gestion-emisiones/shared/CronogramaVersionSelector";

interface Props {
  data: any;
  nemonico: string;
  moneda: string;
  monedaComision?: string;
  flagReprogramado: string;
}

const DataField = ({
  label,
  value,
  loading = false,
}: {
  label: string;
  value: React.ReactNode;
  loading?: boolean;
}) => (
  <Box>
    <Typography sx={{ color: "#667085", fontSize: "14px", mb: "4px" }}>
      {label}
    </Typography>
    {loading ? (
      <Skeleton variant="text" width={120} height={26} />
    ) : (
      <Typography sx={{ color: "#14205B", fontSize: "16px", fontWeight: 500 }}>
        {value != null && value !== "" ? value : "-"}
      </Typography>
    )}
  </Box>
);

export const RevisionDetailSections = ({
  data,
  nemonico,
  moneda: _moneda,
  monedaComision: _monedaComision,
  flagReprogramado,
}: Props) => {
  const TIPO_TASA_MAP: Record<number, string> = {
    1: "TEA",
    2: "TNA",
    3: "TEM",
    4: "TNM",
  };
  const TIPO_FECHA_PAGO: Record<string | number, string> = {
    "0": "Fijo",
    "1": "Días habiles",
    "2": "Cada 30 días",
    fijo: "Fijo",
    "dias habiles": "Días habiles",
    "cada 30 dias": "Cada 30 días",
  };
  const TIPO_PERIODO_MAP: Record<number, string> = {
    1: "mensual",
    2: "trimestral",
    3: "semestral",
    4: "anual",
  };
  const MONEDA_MAP: Record<string, string> = {
    SOL: "Soles",
    USD: "Dólares",
    Soles: "Soles",
    Dolares: "Dólares",
    soles: "Soles",
    usd: "Dólares",
  };
  const tipoInstrumentoMap: Record<string, string> = {
    W: "Bono de Titulización",
    Q: "ICP Titulizado",
    D: "Bono de descuento",
  };
  const SIST_AMORT_MAP: Record<string, string> = {
    FR: "Francés",
    AL: "Alemán",
    AM: "Americano",
    CO: "Coril",
    CP: "Coril",
    PE: "Personalizado",
  };

  const totalEmision = (data.cantidadValores || 0) * (data.valorNominal || 0);

  const { data: versiones = [], isLoading: isVersionesLoading } =
    useCronogramaVersionesQuery(nemonico);
  const versionesDisponibles = useMemo(
    () =>
      versiones.length > 0
        ? versiones
        : [
            {
              version: 0,
              serie: "",
              estado: "VIGENTE" as const,
              fechaInicio: data.fechaEmision ?? "",
              fechaFin: data.fechaVencimiento ?? "",
              cantidadCuotas: data.cantidadPeriodos ?? 0,
            },
          ],
    [
      data.cantidadPeriodos,
      data.fechaEmision,
      data.fechaVencimiento,
      versiones,
    ],
  );
  const [versionSeleccionada, setVersionSeleccionada] = useState<number | null>(
    null,
  );
  const maximaVersionConocida = useRef<number | null>(null);

  useEffect(() => {
    maximaVersionConocida.current = null;
    setVersionSeleccionada(null);
  }, [nemonico]);

  useEffect(() => {
    if (!versionesDisponibles.length) return;
    const vigente = versionesDisponibles.find(
      (item) => item.estado === "VIGENTE",
    );
    const maximaVersion = Math.max(
      ...versionesDisponibles.map((item) => item.version),
    );
    const seDescubrioNuevaVersion =
      maximaVersionConocida.current == null ||
      maximaVersion > maximaVersionConocida.current;

    setVersionSeleccionada((actual) => {
      const actualExiste = versionesDisponibles.some(
        (item) => item.version === actual,
      );
      if (seDescubrioNuevaVersion || !actualExiste) {
        return vigente?.version ?? maximaVersion;
      }
      return actual;
    });
    maximaVersionConocida.current = maximaVersion;
  }, [versionesDisponibles]);

  const versionVigente = versionesDisponibles.find(
    (item) => item.estado === "VIGENTE",
  );
  const versionActual =
    versionesDisponibles.find((item) => item.version === versionSeleccionada) ??
    versionVigente ??
    versionesDisponibles[0];
  const versionActiva = versionActual?.version ?? null;

  const { data: configSeleccionada, isLoading: isConfigLoading } =
    useConfigVersionQuery(nemonico, versionActiva);
  const isConfigResolving =
    isVersionesLoading || versionActiva == null || isConfigLoading;
  const tieneSelector = versionesDisponibles.length > 1;

  const formatearFecha = (fecha?: string | null) => {
    if (!fecha) return "-";

    const coincidencia = fecha.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return coincidencia
      ? `${coincidencia[3]}/${coincidencia[2]}/${coincidencia[1]}`
      : fecha;
  };

  const cfgVal = <T,>(current: T, seleccionado: T | undefined | null): T =>
    seleccionado != null ? seleccionado : current;

  const sist08Value =
    configSeleccionada?.sistemaAmortizacion ??
    (tieneSelector ? "" : (data.SIST08 ?? data.sIST08 ?? data.sist08 ?? ""));
  const esCoril = sist08Value === "CO" || sist08Value === "CP";

  const rawTipoDia =
    configSeleccionada?.tipoDiaPago ??
    (tieneSelector
      ? undefined
      : (data.TDIA02 ??
        data.tdia02 ??
        data.tDia02 ??
        data.tipoDiaPago ??
        data.tipoFechaPago));
  const comiMonto = cfgVal(
    data.COMI08 ?? data.comi08 ?? data.comisionAdmin ?? data.comision,
    configSeleccionada?.comisionAdmin,
  );

  const cfgCantidadPeriodos =
    configSeleccionada?.cantidadPeriodos ??
    (tieneSelector ? undefined : data.cantidadPeriodos);

  const tipoTasaValue = cfgVal(
    data.tipoTasa ?? data.TTAS24 ?? data.tTAS24,
    configSeleccionada?.tipoTasa,
  );
  const tasaValue = cfgVal(data.tasa ?? 0, configSeleccionada?.tasa);
  const fechaConfigurada =
    configSeleccionada?.diaEmision &&
    configSeleccionada?.mesEmision &&
    configSeleccionada?.anioEmision
      ? `${String(configSeleccionada.diaEmision).padStart(2, "0")}/${String(configSeleccionada.mesEmision).padStart(2, "0")}/${configSeleccionada.anioEmision}`
      : null;
  const fechaEmisionValue = formatearFecha(
    versionActiva === 0
      ? (fechaConfigurada ?? data.fechaEmision)
      : (versionActual?.fechaInicio ?? fechaConfigurada ?? data.fechaEmision),
  );
  const comisionMonedaValue = cfgVal(
    data.comisionMoneda,
    configSeleccionada?.comisionMoneda,
  );
  const diaPagoValue =
    configSeleccionada?.diaPago ?? (tieneSelector ? undefined : data.diaPago);
  const tipoPeriodoValue =
    configSeleccionada?.tipoPeriodo ??
    (tieneSelector ? undefined : data.tipoPeriodo);

  return (
    <Box
      sx={{ display: "flex", flexDirection: "column", gap: "24px", mb: "24px" }}
    >
      <Box
        sx={{
          p: "24px",
          border: "1px solid #E4E7EC",
          borderRadius: "10px",
          backgroundColor: "#FFFFFF",
        }}
      >
        <Typography
          sx={{
            color: "#14205B",
            fontWeight: 700,
            fontSize: "18px",
            mb: "24px",
          }}
        >
          Datos generales
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} sm={6} md={3}>
            <DataField
              label="Tipo de moneda"
              value={MONEDA_MAP[data.moneda] ?? data.moneda}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <DataField
              label="Emisor"
              value={data.nombreEmisor ?? data.codEmisor}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <DataField
              label="Tipo de instrumento"
              value={
                tipoInstrumentoMap[data.siglaInstrumento] ?? data.instrumento
              }
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <DataField
              label="Cantidad de valores"
              value={data.cantidadValores?.toLocaleString()}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <DataField
              label="Valor nominal"
              value={data.valorNominal?.toLocaleString()}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <DataField
              label="Total de emisión"
              value={totalEmision.toLocaleString()}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <DataField
              label="Tipo de tasa"
              value={TIPO_TASA_MAP[tipoTasaValue] ?? "TEA"}
              loading={isConfigResolving}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <DataField
              label="Porcentaje de la tasa"
              value={`${(tasaValue ?? 0).toFixed(2)}%`}
              loading={isConfigResolving}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <DataField
              label="Fecha de emisión"
              value={fechaEmisionValue}
              loading={isConfigResolving}
            />
          </Grid>
        </Grid>
      </Box>

      <Box
        sx={{
          p: "24px",
          border: "1px solid #E4E7EC",
          borderRadius: "10px",
          backgroundColor: "#FFFFFF",
        }}
      >
        <Typography
          sx={{
            color: "#14205B",
            fontWeight: 700,
            fontSize: "18px",
            mb: "24px",
          }}
        >
          Datos de la comisión
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} sm={6} md={3}>
            <DataField
              label="Tipo de moneda"
              value={MONEDA_MAP[comisionMonedaValue] ?? comisionMonedaValue}
              loading={isConfigResolving}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <DataField
              label={"Comisión administrativa por cuota"}
              value={comiMonto != null ? `${comiMonto.toLocaleString()}` : "-"}
              loading={isConfigResolving}
            />
          </Grid>
        </Grid>
      </Box>

      <Box
        sx={{
          p: "24px",
          border: "1px solid #E4E7EC",
          borderRadius: "10px",
          backgroundColor: "#FFFFFF",
        }}
      >
        {tieneSelector && (
          <CronogramaVersionSelector
            versiones={versionesDisponibles}
            value={versionActiva ?? 0}
            onChange={setVersionSeleccionada}
          />
        )}

        <Typography
          sx={{
            color: "#14205B",
            fontWeight: 700,
            fontSize: "18px",
            mb: "24px",
          }}
        >
          Configuración del cronograma
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} sm={6} md={3}>
            <DataField
              label="Sistema de amortización"
              value={SIST_AMORT_MAP[sist08Value] ?? "-"}
              loading={isConfigResolving}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <DataField
              label="Tipo de fecha de pago"
              value={
                esCoril
                  ? "-"
                  : rawTipoDia != null && rawTipoDia !== ""
                    ? (TIPO_FECHA_PAGO[rawTipoDia] ?? "-")
                    : "-"
              }
              loading={isConfigResolving}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <DataField
              label="Día fijo"
              value={
                esCoril ||
                (rawTipoDia != null &&
                  rawTipoDia !== "" &&
                  rawTipoDia !== "0" &&
                  rawTipoDia !== "fijo")
                  ? "-"
                  : (diaPagoValue ?? "-")
              }
              loading={isConfigResolving}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <DataField
              label="Periodicidad de pago"
              value={
                esCoril ? (
                  "-"
                ) : (
                  <span style={{ textTransform: "capitalize" }}>
                    {TIPO_PERIODO_MAP[tipoPeriodoValue] ?? "-"}
                  </span>
                )
              }
              loading={isConfigResolving}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <DataField
              label="Cantidad de periodos"
              value={cfgCantidadPeriodos}
              loading={isConfigResolving}
            />
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};
