import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSolicitudesParams } from "../store/useSolicitudesParams";
import { useGetEstadosQuery } from "./useGetEstadosQuery";
import { useGetEmpresasQuery } from "./useGetEmpresasQuery";
import { useGetClientesQuery } from "./useGetClientesQuery";
import { useGetTipoServiciosQuery } from "./useGetTipoServiciosQuery";

interface IFilterForm {
  empresaId: string;
  clienteId: string;
  tipoServicioId: string;
  estado: string;
  fechaDesde: string;
  fechaHasta: string;
}

export const useSolicitudesFilter = () => {
  const setBodyRequest = useSolicitudesParams((s) => s.setBodyRequest);
  const setPagination = useSolicitudesParams((s) => s.setPagination);
  const resetState = useSolicitudesParams((s) => s.resetState);
  const bodyRequest = useSolicitudesParams((s) => s.bodyRequest);

  const [selectedEmpresaId, setSelectedEmpresaId] = useState<number | null>(bodyRequest.empresaId);

  const { data: estados = [] } = useGetEstadosQuery();
  const { data: empresas = [], isFetching: loadingEmpresas } = useGetEmpresasQuery();
  const { data: clientes = [], isFetching: loadingClientes } = useGetClientesQuery(selectedEmpresaId);
  const { data: tipoServicios = [] } = useGetTipoServiciosQuery();

  const { control, handleSubmit, reset, watch } = useForm<IFilterForm>({
    defaultValues: {
      empresaId: bodyRequest.empresaId ? String(bodyRequest.empresaId) : "",
      clienteId: bodyRequest.clienteId ? String(bodyRequest.clienteId) : "",
      tipoServicioId: bodyRequest.tipoServicioId ? String(bodyRequest.tipoServicioId) : "",
      estado: bodyRequest.estado || "",
      fechaDesde: bodyRequest.fechaDesde || "",
      fechaHasta: bodyRequest.fechaHasta || "",
    },
  });

  const empresaWatch = watch("empresaId");

  useEffect(() => {
    const id = empresaWatch ? Number(empresaWatch) : null;
    setSelectedEmpresaId(id);
  }, [empresaWatch]);

  const onSubmit = (data: IFilterForm) => {
    setBodyRequest({
      empresaId: data.empresaId ? Number(data.empresaId) : null,
      clienteId: data.clienteId ? Number(data.clienteId) : null,
      tipoServicioId: data.tipoServicioId ? Number(data.tipoServicioId) : null,
      estado: data.estado || null,
      fechaDesde: data.fechaDesde || "",
      fechaHasta: data.fechaHasta || "",
    });
    setPagination({ page: 1 });
  };

  const onReset = () => {
    reset();
    setSelectedEmpresaId(null);
    resetState();
  };

  return {
    control,
    handleSubmit,
    onSubmit,
    onReset,
    estados,
    empresas,
    clientes,
    tipoServicios,
    loadingEmpresas,
    loadingClientes,
  };
};
