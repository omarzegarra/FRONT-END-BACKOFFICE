"use client";

import { Controller, Control, UseFormHandleSubmit, UseFormWatch } from "react-hook-form";
import { CustomSelectStandalone } from "@ui/Atoms/CustomSelectStandalone/CustomSelectStandalone";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { DownloadArrowIcon } from "@global/icons";
import { IEmpresaItem, IEstadoItem } from "modules/notarias-proveedores/interfaces/response/solicitud.interface";

interface IFilterForm {
  empresaId: string;
  estado: string;
  fechaDesde: string;
  fechaHasta: string;
}

interface Props {
  control: Control<IFilterForm>;
  handleSubmit: UseFormHandleSubmit<IFilterForm>;
  watch: UseFormWatch<IFilterForm>;
  onSubmit: (data: IFilterForm) => void;
  onReset: () => void;
  empresas: IEmpresaItem[];
  estados: IEstadoItem[];
  loadingEmpresas: boolean;
  onExport: () => void;
}

export const ConfirmarPagoFilterBox = ({
  control,
  handleSubmit,
  watch,
  onSubmit,
  onReset,
  empresas,
  estados,
  loadingEmpresas,
  onExport,
}: Props) => {
  const fechaDesde = watch("fechaDesde");
  const fechaHasta = watch("fechaHasta");

  const fechaError =
    fechaDesde && fechaHasta && fechaDesde > fechaHasta
      ? "La fecha desde no puede ser mayor que la fecha hasta"
      : null;

  const handleSubmitGuarded = handleSubmit((data) => {
    if (fechaError) return;
    onSubmit(data);
  });

  return (
    <form onSubmit={handleSubmitGuarded} className="bg-white w-full px-4 py-6 rounded-xl">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Controller
          name="empresaId"
          control={control}
          render={({ field }) => (
            <CustomSelectStandalone
              label="Empresa"
              width="100%"
              value={field.value}
              onChange={field.onChange}
              options={empresas.map((e) => ({ value: String(e.id), label: e.label }))}
              isLoading={loadingEmpresas}
            />
          )}
        />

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

        <div className="flex flex-col gap-1">
          <CustomDatePicker
            name="fechaDesde"
            label="Fecha desde"
            control={control}
            width="100%"
            maxDate={fechaHasta || undefined}
          />
        </div>

        <div className="flex flex-col gap-1">
          <CustomDatePicker
            name="fechaHasta"
            label="Fecha hasta"
            control={control}
            width="100%"
            minDate={fechaDesde || undefined}
          />
        </div>
      </div>

      {fechaError && (
        <p className="text-red-500 text-xs mt-2">{fechaError}</p>
      )}

      <div className="flex flex-wrap items-center gap-3 mt-4">
        <CustomButton
          type="submit"
          variant="primary"
          sizes="sm"
          className="!h-[50px] !min-w-[120px]"
          disabled={Boolean(fechaError)}
        >
          Filtrar
        </CustomButton>

        <CustomButton
          type="button"
          variant="outline"
          sizes="sm"
          onClick={onReset}
          className="!h-[50px] !min-w-[120px]"
        >
          Limpiar
        </CustomButton>

        <CustomButton
          type="button"
          variant="outline"
          sizes="sm"
          onClick={onExport}
          className="!h-[50px] !min-w-[120px] flex items-center justify-center gap-1"
        >
          <DownloadArrowIcon sx={{ fontSize: 16 }} />
          Exportar
        </CustomButton>
      </div>
    </form>
  );
};
