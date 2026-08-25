import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { adaptGetEmisiones } from "modules/gestion-emisiones/adapters/emisiones.adapter";
import { getEmisiones } from "modules/gestion-emisiones/services/emisiones.service";
import type { MonedaFilter } from "modules/gestion-emisiones/utils/emisiones.utils";
import type {
  EmisionesFilterBarState,
  SortOption,
} from "modules/gestion-emisiones/shared/EmisionesTableFilterBar";

export type EstadoFilter = "todo" | "vigente" | "pendiente" | "rechazado";

export interface EmisionData {
  id: string;
  emision: string;
  moneda: string;
  emisor: string;
  tipoInstrumento: string;
  valores: number;
  valorNominal: number;
  tasaTea: string;
  tipoTasa: string;
  fechaEmision: string;
  fechaVcto: string;
  estado: string;
}

interface EmisionesQueryResult {
  data: EmisionData[];
  total: number;
}

const INSTRUMENT_OPTIONS = ["Bonos titulizados", "ICP", "Descuentos"];
const DEFAULT_FILTERS = {
  estado: "todo" as EstadoFilter,
  moneda: "PEN" as MonedaFilter,
  sortBy: "emission_desc" as SortOption,
  tipoInstrumento: "Todos los instrumentos",
};

export const ESTADO_FILTER_OPTIONS: { label: string; value: EstadoFilter }[] = [
  { label: "Todos", value: "todo" },
  { label: "Vigentes", value: "vigente" },
  { label: "Pendientes", value: "pendiente" },
  { label: "Rechazados", value: "rechazado" },
];

export const useDashboard = (patrimonioSlug: string, mode: string) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isSuccess = searchParams.get("success") === "true";
  const monedaInicial: MonedaFilter =
    searchParams.get("moneda") === "USD" ? "USD" : "PEN";
  const [pagina, setPagina] = useState(1);
  const [fila, setFila] = useState(8);
  const [estadoFilter, setEstadoFilter] = useState<EstadoFilter>(
    DEFAULT_FILTERS.estado,
  );
  const [monedaFilter, setMonedaFilter] = useState<MonedaFilter>(monedaInicial);
  const [sortBy, setSortBy] = useState<SortOption>(DEFAULT_FILTERS.sortBy);
  const [tipoInstrumentoFilter, setTipoInstrumentoFilter] = useState(
    DEFAULT_FILTERS.tipoInstrumento,
  );

  const estadoParam =
    estadoFilter === "todo"
      ? undefined
      : estadoFilter === "vigente"
        ? "1"
        : estadoFilter === "pendiente"
          ? "0"
          : "2";
  const monedaParam = monedaFilter === "PEN" ? "SOL" : "USD";

  const { data: queryResult, isFetching: isLoadingEmisiones } =
    useQuery<EmisionesQueryResult>({
      queryKey: [
        "emisiones",
        mode,
        patrimonioSlug,
        pagina,
        fila,
        estadoFilter,
        monedaFilter,
        tipoInstrumentoFilter,
        sortBy,
      ],
      queryFn: async () => {
        const codsubg = String(Number(patrimonioSlug.replace("PATRIM", "")));
        const response = await getEmisiones(
          codsubg,
          pagina,
          fila,
          estadoParam,
          monedaParam,
          tipoInstrumentoFilter,
          sortBy === "emission_asc" ? "ASC" : "DESC",
        );
        if (!response?.success || !response.data) return { data: [], total: 0 };
        const adapted = adaptGetEmisiones(response.data);
        return { data: adapted.data, total: adapted.total };
      },
      staleTime: 0,
    });

  const rawData = queryResult?.data ?? [];
  const uniqueInstruments = useMemo(
    () => [
      "Todos los instrumentos",
      ...Array.from(
        new Set([
          ...INSTRUMENT_OPTIONS,
          ...rawData
            .map((item) => item.tipoInstrumento?.trim())
            .filter(Boolean),
        ]),
      ),
    ],
    [rawData],
  );

  const handleMonedaFilter = (moneda: MonedaFilter) => {
    setMonedaFilter(moneda);
    setPagina(1);
  };
  const handleFilterBarChange = (
    newFilters: Partial<EmisionesFilterBarState>,
  ) => {
    if (newFilters.sortBy !== undefined) setSortBy(newFilters.sortBy);
    if (newFilters.tipoInstrumento !== undefined)
      setTipoInstrumentoFilter(newFilters.tipoInstrumento);
    if (newFilters.estado !== undefined)
      setEstadoFilter(newFilters.estado as EstadoFilter);
    if (newFilters.moneda !== undefined) setMonedaFilter(newFilters.moneda);
    setPagina(1);
  };
  const handleClearFilters = () => {
    setEstadoFilter(DEFAULT_FILTERS.estado);
    setMonedaFilter(monedaInicial);
    setSortBy(DEFAULT_FILTERS.sortBy);
    setTipoInstrumentoFilter(DEFAULT_FILTERS.tipoInstrumento);
    setPagina(1);
  };

  return {
    tableData: rawData,
    rawCount: rawData.length,
    uniqueInstruments,
    isSuccess,
    isLoadingEmisiones,
    pagina,
    setPagina,
    fila,
    setFila,
    total: queryResult?.total ?? rawData.length,
    estadoFilter,
    monedaFilter,
    handleMonedaFilter,
    sortBy,
    tipoInstrumentoFilter,
    handleFilterBarChange,
    handleClearFilters,
    hasActiveFilters:
      estadoFilter !== DEFAULT_FILTERS.estado ||
      monedaFilter !== monedaInicial ||
      sortBy !== DEFAULT_FILTERS.sortBy ||
      tipoInstrumentoFilter !== DEFAULT_FILTERS.tipoInstrumento,
    handleSelectPatrimonio: (value: string) =>
      router.push(`/intranet/gestion-emisiones/${mode}/${value}`),
    handleRegisterClick: () =>
      router.push(
        `/intranet/gestion-emisiones/emisiones/${patrimonioSlug}/register`,
      ),
  };
};
