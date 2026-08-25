"use client";

import { SearchIcon } from "@global/icons";
import { ExcelOutlineIcon } from "@global/icons/ExcelOutlineIcon";
import { CustomSelectStandalone } from "@ui/Atoms/CustomSelectStandalone/CustomSelectStandalone";
import { CustomAutocompleteStandalone } from "@ui/Atoms/CustomAutocompleteStandalone/CustomAutocompleteStandalone";
import { CustomDatePickerClearable } from "@ui/Atoms/CustomDatePicker/CustomDatePickerClearable";
import { STATE_OPTIONS } from "modules/monthly-payments/const";
import { useFilterBoxHistoricalReport } from "./useFilterBoxHistoricalReport";

interface Props {
  onDownload: () => void;
}

export const FilterBoxHistoricalReport = (props: Props) => {
  const {
    control,
    filters,
    fondoOptions,
    monedaOptions,
    isFetchingVistas,
    handleSelect,
    handleSearch,
    handleClean,
    handleDownload,
  } = useFilterBoxHistoricalReport(props);

  return (
    <div className="bg-white w-full rounded-xl px-6 py-6 flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
        <CustomDatePickerClearable
            width="100%"
            name="periodo"
            control={control}
            label="Fecha de Procesamiento"
            floatingLabelText={false}
            clearable
          />
          <CustomAutocompleteStandalone
            width="100%"
            label="Cód. / Nombre Fondo"
            options={fondoOptions}
            value={filters.fondo}
            onChange={handleSelect("fondo")}
            isLoading={isFetchingVistas}
            placeholder="Escriba código o nombre..."
          />
          <CustomSelectStandalone
            width="100%"
            label="Moneda"
            options={monedaOptions}
            value={filters.moneda}
            onChange={handleSelect("moneda")}
          />
          <CustomSelectStandalone
            width="100%"
            label="Estado"
            options={STATE_OPTIONS}
            value={filters.estado}
            onChange={handleSelect("estado")}
          />
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3">
        <button
          type="button"
          className="btn btn-blue h-[44px] min-w-[130px] flex items-center justify-center gap-2"
          onClick={handleSearch}
        >
          <SearchIcon className="text-white text-[17px]" />
          <span>Buscar</span>
        </button>
        <button
          type="button"
          className="btn btn-white-blue h-[44px] min-w-[130px] flex items-center justify-center"
          onClick={handleClean}
        >
          Limpiar
        </button>
        <button
          type="button"
          className="btn btn-white-green h-[44px] min-w-[170px] flex items-center justify-center gap-2"
          onClick={handleDownload}
        >
          <ExcelOutlineIcon sx={{ fontSize: 20, color: "currentColor" }} />
          <span>Descargar Excel</span>
        </button>
      </div>
    </div>
  );
};
