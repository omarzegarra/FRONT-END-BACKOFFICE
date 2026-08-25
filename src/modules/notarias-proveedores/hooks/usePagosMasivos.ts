"use client";

import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import {
  getPagosMasivos,
  procesarPagosMasivos,
  getClientesPagoMasivo,
  getProveedores,
  getBancos,
  getCuentasPagador,
} from "../services/solicitud.service";
import {
  IPagoMasivoItem,
  IClientePagoMasivoItem,
  IProveedorItem,
  IBancoItem,
  ICuentaPagadorItem,
} from "../interfaces/response/solicitud.interface";

interface FilterState {
  empresaId: number | null;
  pagadorId: number | null;
  proveedorId: number | null;
}

const initialFilter: FilterState = {
  empresaId: null,
  pagadorId: null,
  proveedorId: null,
};

export const usePagosMasivos = () => {
  const userCode = useAuthStore((s) => s.code);

  const [filter, setFilter] = useState<FilterState>(initialFilter);
  const [appliedFilter, setAppliedFilter] = useState<FilterState | null>(null);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(5);
  const [selected, setSelected] = useState<string[]>([]);

  const clientesQuery = useQuery({
    queryKey: ["notarias-clientes-pago-masivo", filter.empresaId],
    queryFn: async (): Promise<IClientePagoMasivoItem[]> => {
      const res = await getClientesPagoMasivo({ empresaId: filter.empresaId });
      return res.data ?? [];
    },
    enabled: Boolean(filter.empresaId),
  });

  const proveedoresQuery = useQuery({
    queryKey: ["notarias-proveedores-pago-masivo", filter.empresaId],
    queryFn: async (): Promise<IProveedorItem[]> => {
      const res = await getProveedores({ empresaId: filter.empresaId });
      return res.data ?? [];
    },
    enabled: Boolean(filter.empresaId),
  });

  const pagosQuery = useQuery({
    queryKey: ["notarias-pagos-masivos", appliedFilter],
    queryFn: async (): Promise<IPagoMasivoItem[]> => {
      if (!appliedFilter) return [];
      const res = await getPagosMasivos({
        empresaId: appliedFilter.empresaId,
        proveedorId: appliedFilter.proveedorId,
        pagadorId: appliedFilter.pagadorId,
        bancoId: null,
        paginacion: { pagina: 1, registrosPorPagina: 100000, totalRegistros: 1 },
        usuCrea: String(userCode ?? ""),
      });
      return res.data ?? [];
    },
    enabled: Boolean(appliedFilter),
  });

  const procesarMutation = useMutation({
    mutationFn: async (vars: {
      filteredRows: any[];
      cuentaCodigo: string;
      cuentaDesc: string;
    }) => {
      return procesarPagosMasivos({
        idsComprobantes: vars.filteredRows,
        idEmpresa: appliedFilter?.empresaId ?? null,
        idPagador: appliedFilter?.pagadorId ?? null,
        cuentaProcesar: vars.cuentaCodigo,
        descCuentaProcesar: vars.cuentaDesc,
        usuCrea: String(userCode ?? ""),
      });
    },
  });

  const handleChangeEmpresa = (value: number | null) => {
    setFilter({ empresaId: value, pagadorId: null, proveedorId: null });
  };

  const handleChangePagador = (value: number | null) => {
    setFilter((p) => ({ ...p, pagadorId: value }));
  };

  const handleChangeProveedor = (value: number | null) => {
    setFilter((p) => ({ ...p, proveedorId: value }));
  };

  const handleFiltrar = () => {
    if (!filter.empresaId || !filter.pagadorId || !filter.proveedorId) {
      return false;
    }
    setSelected([]);
    setPage(1);
    setAppliedFilter({ ...filter });
    return true;
  };

  const canProcesar = selected.length > 0;
  const canFiltrar = Boolean(filter.empresaId && filter.pagadorId && filter.proveedorId);

  return {
    filter,
    handleChangeEmpresa,
    handleChangePagador,
    handleChangeProveedor,
    handleFiltrar,
    canFiltrar,
    canProcesar,

    clientes: clientesQuery.data ?? [],
    loadingClientes: clientesQuery.isFetching,
    proveedores: proveedoresQuery.data ?? [],
    loadingProveedores: proveedoresQuery.isFetching,

    data: pagosQuery.data ?? [],
    loadingPagos: pagosQuery.isFetching,
    refetchPagos: pagosQuery.refetch,

    page,
    setPage,
    size,
    setSize,

    selected,
    setSelected,

    appliedFilter,
    procesarMutation,
  };
};

export const useBancosByPagador = (pagadorId: number | null) => {
  return useQuery({
    queryKey: ["notarias-bancos-pago-masivo", pagadorId],
    queryFn: async (): Promise<IBancoItem[]> => {
      const res = await getBancos({ empresaId: pagadorId });
      return res.data ?? [];
    },
    enabled: Boolean(pagadorId),
  });
};

export const useCuentasPagador = (libreria: string | undefined, idBanco: number | null) => {
  return useQuery({
    queryKey: ["notarias-cuentas-pagador", libreria, idBanco],
    queryFn: async (): Promise<ICuentaPagadorItem[]> => {
      const res = await getCuentasPagador(String(libreria), Number(idBanco));
      return res.data ?? [];
    },
    enabled: Boolean(libreria && idBanco),
  });
};
