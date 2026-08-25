"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  getPagosMasivosReporte,
  getClientesPagoMasivo,
  getProveedores,
} from "../services/solicitud.service";
import {
  IPagoMasivoReporteItem,
  IClientePagoMasivoItem,
  IProveedorItem,
} from "../interfaces/response/solicitud.interface";

const getDefaultDates = () => {
  const today = new Date();
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(today.getDate() - 30);
  return {
    fechaFin: today.toISOString().split("T")[0],
    fechaInicio: thirtyDaysAgo.toISOString().split("T")[0],
  };
};

interface FilterState {
  empresaId: number | null;
  pagadorId: number | null;
  proveedorId: number | null;
  fechaInicio: string;
  fechaFin: string;
}

export const usePagosMasivosReporte = () => {
  const defaults = getDefaultDates();

  const [filter, setFilter] = useState<FilterState>({
    empresaId: null,
    pagadorId: null,
    proveedorId: null,
    ...defaults,
  });

  const [appliedFilter, setAppliedFilter] = useState<FilterState | null>(null);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);

  const clientesQuery = useQuery({
    queryKey: ["notarias-clientes-pago-masivo-reporte", filter.empresaId],
    queryFn: async (): Promise<IClientePagoMasivoItem[]> => {
      const res = await getClientesPagoMasivo({ empresaId: filter.empresaId });
      return res.data ?? [];
    },
    enabled: Boolean(filter.empresaId),
  });

  const proveedoresQuery = useQuery({
    queryKey: ["notarias-proveedores-reporte", filter.empresaId],
    queryFn: async (): Promise<IProveedorItem[]> => {
      const res = await getProveedores({ empresaId: filter.empresaId });
      return res.data ?? [];
    },
    enabled: Boolean(filter.empresaId),
  });

  const reporteQuery = useQuery({
    queryKey: ["notarias-pagos-masivos-reporte", appliedFilter],
    queryFn: async (): Promise<IPagoMasivoReporteItem[]> => {
      if (!appliedFilter) return [];
      const res = await getPagosMasivosReporte({
        ...appliedFilter,
        paginacion: { pagina: 1, registrosPorPagina: 100000, totalRegistros: 1 },
      });
      return res.data ?? [];
    },
    enabled: Boolean(appliedFilter),
  });

  const handleChangeEmpresa = (value: number | null) => {
    setFilter((p) => ({ ...p, empresaId: value, pagadorId: null, proveedorId: null }));
  };

  const handleChangePagador = (value: number | null) => {
    setFilter((p) => ({ ...p, pagadorId: value }));
  };

  const handleChangeProveedor = (value: number | null) => {
    setFilter((p) => ({ ...p, proveedorId: value }));
  };

  const handleChangeFechaInicio = (value: string) => {
    setFilter((p) => ({ ...p, fechaInicio: value }));
  };

  const handleChangeFechaFin = (value: string) => {
    setFilter((p) => ({ ...p, fechaFin: value }));
  };

  const handleFiltrar = () => {
    if (!filter.empresaId || !filter.pagadorId || !filter.proveedorId) return false;
    setPage(1);
    setAppliedFilter({ ...filter });
    return true;
  };

  const canFiltrar = Boolean(
    filter.empresaId && filter.pagadorId && filter.proveedorId && filter.fechaInicio && filter.fechaFin
  );

  return {
    filter,
    handleChangeEmpresa,
    handleChangePagador,
    handleChangeProveedor,
    handleChangeFechaInicio,
    handleChangeFechaFin,
    handleFiltrar,
    canFiltrar,

    clientes: clientesQuery.data ?? [],
    loadingClientes: clientesQuery.isFetching,
    proveedores: proveedoresQuery.data ?? [],
    loadingProveedores: proveedoresQuery.isFetching,

    data: reporteQuery.data ?? [],
    loadingReporte: reporteQuery.isFetching,

    page,
    setPage,
    size,
    setSize,
  };
};
