"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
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
} from "@mui/material";
import { ReceiptEditIcon } from "@global/icons";
import { TablePagination } from "modules/gestion-emisiones/shared/TablePagination";
import {
  EmisionesTableFilterBar,
  SortOption,
  EmisionesFilterBarState,
} from "modules/gestion-emisiones/shared/EmisionesTableFilterBar";
import { sortAndFilterEmisiones } from "modules/gestion-emisiones/utils/emisionesSort.utils";
import { PatrimonioEmisionResponse } from "modules/gestion-emisiones/types/patrimonioPosicion.types";
import { formatMontoConSimbolo } from "modules/gestion-emisiones/utils/format.utils";

const PATRIMONIO_ESTADO_OPTIONS = [
  { label: "Todos", value: "" },
  { label: "Solo aprobados", value: "1" },
  { label: "Pendientes", value: "0" },
];

interface Props {
  emisiones: PatrimonioEmisionResponse[];
  isLoading: boolean;
  codigoPatrimonio: string;
  currency: "PEN" | "USD";
  onCurrencyChange: (currency: "PEN" | "USD") => void;
  esta01Filter: "" | "1" | "0";
  onEsta01FilterChange: (value: "" | "1" | "0") => void;
}

const headers: Array<[string, "left" | "right" | "center"]> = [
  ["Mnemónico", "left"],
  ["Emisión", "left"],
  ["Valor nominal", "right"],
  ["Valor futuro", "right"],
  ["Valor actual", "right"],
  ["Acción", "center"],
];

export const PatrimonioEmisionesTable = ({
  emisiones,
  isLoading,
  codigoPatrimonio,
  currency,
  onCurrencyChange,
  esta01Filter,
  onEsta01FilterChange,
}: Props) => {
  const router = useRouter();
  const [pagina, setPagina] = useState(1);
  const [fila, setFila] = useState(8);

  const [sortBy, setSortBy] = useState<SortOption>("emission_desc");
  const [tipoInstrumento, setTipoInstrumento] = useState<string>(
    "Todos los instrumentos",
  );

  const handleFilterChange = (newFilters: Partial<EmisionesFilterBarState>) => {
    if (newFilters.sortBy !== undefined) setSortBy(newFilters.sortBy);
    if (newFilters.tipoInstrumento !== undefined)
      setTipoInstrumento(newFilters.tipoInstrumento);
    if (newFilters.moneda !== undefined) onCurrencyChange(newFilters.moneda);
    if (newFilters.estado !== undefined)
      onEsta01FilterChange(newFilters.estado as "" | "1" | "0");
    setPagina(1);
  };

  const handleClearFilters = () => {
    setSortBy("emission_desc");
    setTipoInstrumento("Todos los instrumentos");
    onCurrencyChange("PEN");
    onEsta01FilterChange("");
    setPagina(1);
  };

  const hasActiveFilters =
    sortBy !== "emission_desc" ||
    tipoInstrumento !== "Todos los instrumentos" ||
    currency !== "PEN" ||
    esta01Filter !== "";

  const instrumentOptions = useMemo(() => {
    const set = new Set<string>();
    emisiones.forEach((item: any) => {
      const inst = item.tipoInstrumento || item.instrumento;
      if (inst) set.add(String(inst).trim());
    });
    return ["Todos los instrumentos", ...Array.from(set)];
  }, [emisiones]);

  const emisionesOrdenadas = useMemo(() => {
    return sortAndFilterEmisiones(emisiones, {
      sortBy,
      tipoInstrumento,
    });
  }, [emisiones, sortBy, tipoInstrumento]);

  const totalPages = Math.max(1, Math.ceil(emisionesOrdenadas.length / fila));
  const rows = emisionesOrdenadas.slice((pagina - 1) * fila, pagina * fila);

  useEffect(() => {
    if (pagina > totalPages) {
      setPagina(totalPages);
    }
  }, [pagina, totalPages]);

  return (
    <Box>
      <EmisionesTableFilterBar
        filters={{
          sortBy,
          tipoInstrumento,
          estado: esta01Filter,
          moneda: currency,
        }}
        instrumentOptions={instrumentOptions}
        onFilterChange={handleFilterChange}
        showEstadoFilter
        showMonedaFilter
        estadoOptions={PATRIMONIO_ESTADO_OPTIONS}
        onClearFilters={handleClearFilters}
        hasActiveFilters={hasActiveFilters}
      />

      <TableContainer
        component={Paper}
        sx={{
          borderRadius: "10px",
          overflow: "hidden",
          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.05)",
        }}
      >
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#EAF7FF", height: "56px" }}>
              {headers.map(([label, align]) => (
                <TableCell
                  key={label}
                  align={align}
                  sx={{
                    color: "#14205B",
                    fontWeight: 600,
                    fontSize: "14px",
                    borderBottom: "1px solid #E4E7EC",
                    ...(label === "Mnemónico" ? { pl: "24px" } : {}),
                    ...(label === "Acción" ? { pr: "24px" } : {}),
                  }}
                >
                  {label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: "32px" }}>
                  <CircularProgress size={28} />
                </TableCell>
              </TableRow>
            ) : !emisionesOrdenadas.length ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  align="center"
                  sx={{ py: "32px", color: "#667085" }}
                >
                  No hay emisiones que coincidan con los criterios seleccionados
                </TableCell>
              </TableRow>
            ) : (
              rows.map((emision) => (
                <TableRow
                  key={emision.nemonico}
                  sx={{
                    height: "56px",
                    "&:hover": { backgroundColor: "#F9FAFB" },
                  }}
                >
                  <TableCell
                    sx={{ pl: "24px", color: "#344054", fontWeight: 500 }}
                  >
                    {emision.nemonico}
                  </TableCell>
                  <TableCell sx={{ color: "#475467" }}>
                    {emision.numeroEmision || "-"}
                  </TableCell>
                  <TableCell align="right" sx={{ color: "#344054" }}>
                    {formatMontoConSimbolo(
                      emision.valorNominal,
                      emision.moneda,
                    )}
                  </TableCell>
                  <TableCell align="right" sx={{ color: "#344054" }}>
                    {formatMontoConSimbolo(emision.valorFuturo, emision.moneda)}
                  </TableCell>
                  <TableCell align="right" sx={{ color: "#344054" }}>
                    {formatMontoConSimbolo(emision.valorActual, emision.moneda)}
                  </TableCell>
                  <TableCell align="center" sx={{ pr: "24px" }}>
                    <Tooltip title="Ver inversionistas y gestionar pagos" arrow>
                      <IconButton
                        size="small"
                        onClick={() =>
                          router.push(
                            `/intranet/gestion-emisiones/patrimonios/${encodeURIComponent(codigoPatrimonio)}/${encodeURIComponent(emision.nemonico)}/inversionistas`,
                          )
                        }
                        sx={{
                          color: "#1164E7",
                          "&:hover": { backgroundColor: "#EBF3FF" },
                        }}
                      >
                        <ReceiptEditIcon />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
      {emisionesOrdenadas.length > 0 && (
        <TablePagination
          total={emisionesOrdenadas.length}
          fila={fila}
          pagina={pagina}
          onPageChange={setPagina}
          onRowsChange={(value) => {
            setFila(value);
            setPagina(1);
          }}
        />
      )}
    </Box>
  );
};
