"use client";

import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Box,
  CircularProgress,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import { Breadcrumb } from "modules/gestion-emisiones/shared/Breadcrumb";
import { TablePagination } from "modules/gestion-emisiones/shared/TablePagination";
import { normalizarMoneda } from "modules/gestion-emisiones/utils/emisiones.utils";
import { getCronogramaCompleto } from "modules/gestion-emisiones/services/cronograma.service";
import { getEmisionDetalle } from "modules/gestion-emisiones/services/emisionDetalle.service";
import type { CronogramaConsolidadoItem } from "modules/gestion-emisiones/types/cronograma.types";
import { ArrowBackIcon } from "@global/icons/ArrowBackIcon";

type CampoMonto =
  | "capital"
  | "amortizacion"
  | "interes"
  | "total"
  | "comision"
  | "igv"
  | "totalComision";

type DetalleCuota = CronogramaConsolidadoItem & {
  nemonico: string;
  moneda: string;
};

type FilaConsolidada = {
  numero: number;
  fecha: string;
  detalles: DetalleCuota[];
  estado: "Pagado" | "Pendiente";
};

const simboloMoneda = (moneda: string) =>
  normalizarMoneda(moneda) === "USD" ? "$" : "S/";

const formatoNumero = (monto: number) =>
  Number(monto ?? 0).toLocaleString("es-PE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const obtenerMonto = (detalle: DetalleCuota, campo: CampoMonto) => {
  switch (campo) {
    case "capital":
      return detalle.saldoCapital;
    case "amortizacion":
      return detalle.capital;
    case "interes":
      return detalle.interes;
    case "total":
      return Number(detalle.capital ?? 0) + Number(detalle.interes ?? 0);
    case "comision":
      return detalle.totalComisionBase;
    case "igv":
      return detalle.totalIgv;
    case "totalComision":
      return detalle.totalComision;
  }
};

const agruparPorMoneda = (detalles: DetalleCuota[], campo: CampoMonto) => {
  const totales = new Map<string, number>();
  detalles.forEach((detalle) => {
    const moneda = normalizarMoneda(detalle.moneda);
    totales.set(
      moneda,
      (totales.get(moneda) ?? 0) + Number(obtenerMonto(detalle, campo) ?? 0),
    );
  });
  return Array.from(totales.entries());
};

const descripcionMonto = (detalles: DetalleCuota[], campo: CampoMonto) =>
  agruparPorMoneda(detalles, campo)
    .map(
      ([moneda, monto]) => `${simboloMoneda(moneda)} ${formatoNumero(monto)}`,
    )
    .join(" + ");

const etiquetaCampo: Record<CampoMonto, string> = {
  capital: "Detalle de capital",
  amortizacion: "Detalle de amortización",
  interes: "Detalle de intereses",
  total: "Detalle del total",
  comision: "Detalle de comisión",
  igv: "Detalle de IGV",
  totalComision: "Detalle de comisión total",
};

const detallePorNemonico = (detalles: DetalleCuota[], campo: CampoMonto) => (
  <Box sx={{ minWidth: 250 }}>
    <Typography
      sx={{
        color: "#667085",
        fontSize: "10px",
        fontWeight: 700,
        letterSpacing: "0.7px",
        mb: "8px",
        textTransform: "uppercase",
      }}
    >
      {etiquetaCampo[campo]}
    </Typography>
    {detalles.map((detalle) => (
      <Box
        key={detalle.nemonico}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          py: "6px",
          borderTop: "1px solid #EAECF0",
        }}
      >
        <Typography
          sx={{ color: "#344054", fontSize: "12px", fontWeight: 600 }}
        >
          {detalle.nemonico}
        </Typography>
        <Typography
          sx={{
            color: "#14205B",
            fontSize: "12px",
            fontWeight: 700,
            whiteSpace: "nowrap",
          }}
        >
          {simboloMoneda(detalle.moneda)}{" "}
          {formatoNumero(obtenerMonto(detalle, campo))}
        </Typography>
      </Box>
    ))}
  </Box>
);

const MoneyCell = ({
  fila,
  campo,
}: {
  fila: FilaConsolidada;
  campo: CampoMonto;
}) => (
  <Tooltip
    arrow
    placement="top"
    title={detallePorNemonico(fila.detalles, campo)}
    slotProps={{
      tooltip: {
        sx: {
          bgcolor: "#FFFFFF",
          color: "#344054",
          border: "1px solid #D0D5DD",
          borderRadius: "10px",
          boxShadow: "0 10px 24px rgba(16, 24, 40, 0.14)",
          px: "14px",
          py: "12px",
          maxWidth: "none",
        },
      },
      arrow: {
        sx: { color: "#FFFFFF", "&:before": { border: "1px solid #D0D5DD" } },
      },
    }}
  >
    <Box
      component="span"
      sx={{
        cursor: "help",
        whiteSpace: "nowrap",
        borderBottom: "1px dashed #98A2B3",
        transition: "color 150ms ease, border-color 150ms ease",
        "&:hover": { color: "#175CD3", borderColor: "#175CD3" },
      }}
    >
      {descripcionMonto(fila.detalles, campo)}
    </Box>
  </Tooltip>
);

interface Props {
  investorId: string;
  investorName: string;
  numeroEmision: number;
  nemonicos: string[];
  onBack: () => void;
}

export const InvestorSerieCronograma = ({
  investorId,
  investorName,
  numeroEmision,
  nemonicos,
  onBack,
}: Props) => {
  const [pagina, setPagina] = useState(1);
  const [fila, setFila] = useState(8);
  const { data, isLoading, isError } = useQuery({
    queryKey: [
      "cronograma-serie-inversionista",
      investorId,
      numeroEmision,
      nemonicos,
    ],
    queryFn: async () => {
      const resultados = await Promise.all(
        nemonicos.map(async (nemonico) => {
          try {
            const [cronograma, detalle] = await Promise.all([
              getCronogramaCompleto(nemonico),
              getEmisionDetalle(nemonico),
            ]);
            const moneda = detalle?.data?.moneda ?? detalle?.moneda ?? "SOL";
            const cuotas =
              cronograma.success && Array.isArray(cronograma.data)
                ? cronograma.data.map((cuota) => ({
                    ...cuota,
                    nemonico,
                    moneda,
                  }))
                : [];
            return { nemonico, cuotas };
          } catch {
            return { nemonico, cuotas: [] as DetalleCuota[] };
          }
        }),
      );

      const porFecha = new Map<string, FilaConsolidada>();
      resultados
        .flatMap(({ cuotas }) => cuotas)
        .forEach((detalle) => {
          const fecha = `${String(detalle.diaCuota).padStart(2, "0")}/${String(detalle.mesCuota).padStart(2, "0")}/${detalle.anioCuota}`;
          const existente = porFecha.get(fecha);
          if (existente) {
            existente.detalles.push(detalle);
            return;
          }
          porFecha.set(fecha, {
            numero: 0,
            fecha,
            detalles: [detalle],
            estado: "Pendiente",
          });
        });

      let siguienteCuota = 1;
      const filas = Array.from(porFecha.values())
        .map((fila) => ({
          ...fila,
          estado: fila.detalles.every(
            (detalle) =>
              detalle.estado === "PAGADO" ||
              detalle.estadoTotal === "PAGADO" ||
              detalle.estadoPago?.trim().toUpperCase() === "P",
          )
            ? "Pagado"
            : ("Pendiente" as FilaConsolidada["estado"]),
        }))
        .sort((a, b) => {
          const [diaA, mesA, anioA] = a.fecha.split("/").map(Number);
          const [diaB, mesB, anioB] = b.fecha.split("/").map(Number);
          return (
            new Date(anioA, mesA - 1, diaA).getTime() -
            new Date(anioB, mesB - 1, diaB).getTime()
          );
        })
        .map((fila) => ({
          ...fila,
          numero: fila.detalles.some(
            (detalle) => Number(detalle.nroCuota ?? 0) > 0,
          )
            ? siguienteCuota++
            : 0,
        }));

      return {
        filas,
        sinCronograma: resultados
          .filter(({ cuotas }) => cuotas.length === 0)
          .map(({ nemonico }) => nemonico),
      };
    },
    enabled: nemonicos.length > 0,
  });
  const filas = data?.filas ?? [];
  const sinCronograma = data?.sinCronograma ?? [];
  const total = filas.length;
  const filasPaginadas = filas.slice((pagina - 1) * fila, pagina * fila);

  useEffect(() => {
    if (pagina > 1 && (pagina - 1) * fila >= total) {
      setPagina(1);
    }
  }, [fila, pagina, total]);

  const handleRowsChange = (rows: number) => {
    setFila(rows);
    setPagina(1);
  };

  if (isLoading) {
    return (
      <Box sx={{ minHeight: "40vh", display: "grid", placeItems: "center" }}>
        <CircularProgress />
      </Box>
    );
  }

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
              label: "Inversionista",
              href: "/intranet/gestion-emisiones/inversionista",
            },
            {
              label: investorName,
              href: `/intranet/gestion-emisiones/inversionista/${investorId}`,
            },
            { label: "Cronograma consolidado" },
          ]}
        />
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            px: "24px",
            py: "16px",
          }}
        >
          <IconButton
            onClick={onBack}
            sx={{ color: "#14205B" }}
            aria-label="Volver"
          >
            <ArrowBackIcon />
          </IconButton>
          <Typography
            variant="h1"
            sx={{ fontSize: 28, fontWeight: 700, color: "#14205B" }}
          >
            Cronograma consolidado — Emisión {numeroEmision}
          </Typography>
        </Box>
      </Box>

      <Typography sx={{ mb: 2, color: "#667085", fontSize: 14, pl: "8px" }}>
        {nemonicos.length} nemónico{nemonicos.length !== 1 ? "s" : ""}{" "}
        participante{nemonicos.length !== 1 ? "s" : ""}
      </Typography>

      {sinCronograma.length > 0 && (
        <Box
          sx={{
            mb: 2,
            p: 1.5,
            borderRadius: 1,
            bgcolor: "#FFF4E5",
            color: "#B54708",
            fontSize: 13,
          }}
        >
          No se encontraron cuotas activas para: {sinCronograma.join(", ")}. Ese
          cronograma debe revisarse en la emisión antes de consolidarlo.
        </Box>
      )}

      <TableContainer
        component={Paper}
        sx={{
          borderRadius: "10px",
          overflow: "auto",
          boxShadow: "none",
          border: "1px solid #E4E7EC",
        }}
      >
        <Table sx={{ minWidth: 780 }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#EFF4FF" }}>
              {[
                "Cuota",
                "Fecha",
                "Capital",
                "Amortización",
                "Interés",
                "Total",
              ].map((titulo) => (
                <TableCell
                  key={titulo}
                  align={titulo === "Fecha" ? "left" : "right"}
                  sx={{
                    color: "#14205B",
                    fontWeight: 700,
                    fontSize: "12px",
                    py: "16px",
                    whiteSpace: "nowrap",
                  }}
                >
                  {titulo}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {isError ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No se pudo cargar el cronograma consolidado.
                </TableCell>
              </TableRow>
            ) : filas.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No hay cuotas para consolidar.
                </TableCell>
              </TableRow>
            ) : (
              filasPaginadas.map((fila) => (
                <TableRow key={fila.fecha} sx={{ height: "56px" }}>
                  <TableCell
                    align="right"
                    sx={{ py: "14px", color: "#344054", fontWeight: 500 }}
                  >
                    {fila.numero}
                  </TableCell>
                  <TableCell
                    sx={{ py: "14px", color: "#344054", fontWeight: 500 }}
                  >
                    {fila.fecha}
                  </TableCell>
                  <TableCell align="right">
                    <MoneyCell fila={fila} campo="capital" />
                  </TableCell>
                  <TableCell align="right">
                    <MoneyCell fila={fila} campo="amortizacion" />
                  </TableCell>
                  <TableCell align="right">
                    <MoneyCell fila={fila} campo="interes" />
                  </TableCell>
                  <TableCell align="right">
                    <MoneyCell fila={fila} campo="total" />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
      {total > 0 && (
        <TablePagination
          total={total}
          fila={fila}
          pagina={pagina}
          onPageChange={setPagina}
          onRowsChange={handleRowsChange}
        />
      )}
    </Box>
  );
};
