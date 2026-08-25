"use client";

import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { CustomSelectStandalone } from "@ui/Atoms/CustomSelectStandalone/CustomSelectStandalone";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { Controller } from "react-hook-form";
import { useSolicitudesFilter } from "modules/notarias-proveedores/hooks/useSolicitudesFilter";
import { useSolicitudesParams } from "modules/notarias-proveedores/store/useSolicitudesParams";
import { descargarExcel } from "modules/notarias-proveedores/services/solicitud.service";
import { DownloadArrowIcon } from "@global/icons";

interface Props {
  onNuevo?: () => void;
}

export const SolicitudesFilterBox = ({ onNuevo }: Props) => {
  const {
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
  } = useSolicitudesFilter();

  const bodyRequest = useSolicitudesParams((s) => s.bodyRequest);

  const handleExport = async () => {
    await descargarExcel({
      ...bodyRequest,
      paginacion: { pagina: 1, registrosPorPagina: 100000, totalRegistros: 100000000 },
    });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white w-full px-4 py-6 rounded-xl"
    >
      <div className="grid grid-cols-4 xl:grid-cols-8 gap-4 items-end">
        {/* Fila 1: filtros — col-span-2 cada uno para alinearse con los dates */}
        <div className="col-span-2">
          <Controller
            name="empresaId"
            control={control}
            render={({ field }) => (
              <CustomSelectStandalone
                label="Empresas"
                width="100%"
                value={field.value}
                onChange={field.onChange}
                options={empresas.map((e) => ({ value: String(e.id), label: e.label }))}
                isLoading={loadingEmpresas}
              />
            )}
          />
        </div>

        <div className="col-span-2">
          <Controller
            name="clienteId"
            control={control}
            render={({ field }) => (
              <CustomSelectStandalone
                label="Cliente"
                width="100%"
                value={field.value}
                onChange={field.onChange}
                options={clientes.map((c) => ({ value: String(c.id), label: c.razonSocial }))}
                isLoading={loadingClientes}
                disabled={!clientes.length}
              />
            )}
          />
        </div>

        <div className="col-span-2">
          <Controller
            name="tipoServicioId"
            control={control}
            render={({ field }) => (
              <CustomSelectStandalone
                label="Tipo de servicio"
                width="100%"
                value={field.value}
                onChange={field.onChange}
                options={tipoServicios.map((t) => ({ value: String(t.id), label: t.nombre }))}
              />
            )}
          />
        </div>

        <div className="col-span-2">
          <Controller
            name="estado"
            control={control}
            render={({ field }) => (
              <CustomSelectStandalone
                label="Estado"
                width="100%"
                value={field.value}
                onChange={field.onChange}
                options={estados.map((e) => ({ value: e.codigo, label: e.descripcion }))}
              />
            )}
          />
        </div>

        {/* Fila 2: fechas (col-span-2 = mismo ancho que los selects) + botones (col-span-1 = mitad) */}
        <div className="col-span-2">
          <CustomDatePicker
            name="fechaDesde"
            label="Fecha desde"
            control={control}
            width="100%"
          />
        </div>

        <div className="col-span-2">
          <CustomDatePicker
            name="fechaHasta"
            label="Fecha hasta"
            control={control}
            width="100%"
          />
        </div>

        <CustomButton
          type="submit"
          variant="primary"
          sizes="sm"
          className="w-full !min-w-0 !h-[50px]"
        >
          Filtrar
        </CustomButton>

        <CustomButton
          type="button"
          variant="outline"
          sizes="sm"
          onClick={handleExport}
          className="w-full !min-w-0 !h-[50px] flex items-center justify-center gap-1"
        >
          <DownloadArrowIcon sx={{ fontSize: 16 }} />
          Exportar
        </CustomButton>

        {onNuevo && (
          <CustomButton
            type="button"
            variant="outline"
            sizes="sm"
            onClick={onNuevo}
            className="w-full !min-w-0 !h-[50px]"
          >
            + Nuevo
          </CustomButton>
        )}

        <CustomButton
          type="button"
          variant="outline"
          sizes="sm"
          onClick={onReset}
          className="w-full !min-w-0 !h-[50px]"
        >
          Limpiar
        </CustomButton>
      </div>
    </form>
  );
};
