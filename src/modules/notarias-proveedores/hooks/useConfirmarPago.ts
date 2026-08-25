"use client";

import { useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { descargarExcel, getListSolicitudes } from "../services/solicitud.service";
import { useGetEmpresasQuery } from "./useGetEmpresasQuery";
import { useGetEstadosQuery } from "./useGetEstadosQuery";
import { useConfirmarPagoParams } from "../store/useConfirmarPagoParams";

interface IFilterForm {
  empresaId: string;
  estado: string;
  fechaDesde: string;
  fechaHasta: string;
}

export const useConfirmarPago = () => {
  const bodyRequest = useConfirmarPagoParams((s) => s.bodyRequest);
  const pagination = useConfirmarPagoParams((s) => s.pagination);
  const setBodyRequest = useConfirmarPagoParams((s) => s.setBodyRequest);
  const setPagination = useConfirmarPagoParams((s) => s.setPagination);
  const resetState = useConfirmarPagoParams((s) => s.resetState);

  const { data: empresas = [], isFetching: loadingEmpresas } = useGetEmpresasQuery();
  const { data: estados = [] } = useGetEstadosQuery();

  const { control, handleSubmit, reset, watch } = useForm<IFilterForm>({
    defaultValues: {
      empresaId: bodyRequest.empresaId ? String(bodyRequest.empresaId) : "",
      estado: bodyRequest.estado || "",
      fechaDesde: bodyRequest.fechaDesde || "",
      fechaHasta: bodyRequest.fechaHasta || "",
    },
  });

  const onSubmit = (form: IFilterForm) => {
    setBodyRequest({
      empresaId: form.empresaId ? Number(form.empresaId) : null,
      estado: form.estado || null,
      fechaDesde: form.fechaDesde || "",
      fechaHasta: form.fechaHasta || "",
    });
    setPagination({ page: 1 });
  };

  const onReset = () => {
    reset();
    resetState();
  };

  const requestBody = {
    ...bodyRequest,
    paginacion: { pagina: pagination.page, registrosPorPagina: pagination.size, totalRegistros: 1 },
  };

  const listQuery = useQuery({
    queryKey: ["notarias-confirmar-pago-list", requestBody],
    queryFn: async () => {
      const res = await getListSolicitudes(requestBody);
      return res.data;
    },
    placeholderData: (prev) => prev,
    staleTime: 5 * 60 * 1000,
  });

  const handleExport = async () => {
    await descargarExcel({
      ...bodyRequest,
      paginacion: { pagina: 1, registrosPorPagina: 100000, totalRegistros: 100000000 },
    });
  };

  return {
    control,
    handleSubmit,
    watch,
    onSubmit,
    onReset,
    empresas,
    estados,
    loadingEmpresas,
    handleExport,

    empresaIdApplied: bodyRequest.empresaId,
    data: listQuery.data?.data ?? [],
    totalItems: listQuery.data?.totalItems ?? 0,
    isFetching: listQuery.isFetching,
    page: pagination.page,
    size: pagination.size,
    setPage: (page: number) => setPagination({ page }),
    setSize: (size: number) => setPagination({ size, page: 1 }),
  };
};
