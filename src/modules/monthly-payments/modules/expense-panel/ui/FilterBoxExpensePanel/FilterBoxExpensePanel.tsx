"use client";

import { SearchIcon } from "@global/icons";
import { ExcelOutlineIcon } from "@global/icons/ExcelOutlineIcon";
import { CustomSelectStandalone } from "@ui/Atoms/CustomSelectStandalone/CustomSelectStandalone";
import { CustomAutocompleteStandalone } from "@ui/Atoms/CustomAutocompleteStandalone/CustomAutocompleteStandalone";
import { CustomDatePickerClearable } from "@ui/Atoms/CustomDatePicker/CustomDatePickerClearable";
import { OBSERVATION_OPTIONS } from "modules/monthly-payments/const";
import { useFilterBoxExpensePanel } from "./useFilterBoxExpensePanel";

interface Props {
  onSearch: () => void;
  onRefresh: () => void;
  onDownload: () => void;
}

export const FilterBoxExpensePanel = (props: Props) => {
  const {
    control,
    filters,
    fondoOptions,
    trxOptions,
    bancoOptions,
    isFetchingVistas,
    handleSelect,
    handleSearch,
    handleClean,
    handleRefresh,
    handleDownload,
  } = useFilterBoxExpensePanel(props);

  return (
    <div className="bg-white w-full rounded-xl px-6 py-6 flex flex-col gap-5">
      {/* Fila de filtros */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 items-end">
        <CustomDatePickerClearable
          width="100%"
          name="fechaRegistro"
          control={control}
          label="Fecha de Registro"
          floatingLabelText={false}
          clearable
        />

        <CustomAutocompleteStandalone
          width="100%"
          label="Cód. / Nombre Fondo"
          options={fondoOptions}
          value={filters.codFondo}
          onChange={handleSelect("codFondo")}
          isLoading={isFetchingVistas}
          placeholder="Escriba código o nombre..."
        />

        <CustomSelectStandalone
          width="100%"
          label="Banco"
          options={bancoOptions}
          value={filters.bancoCargo}
          onChange={handleSelect("bancoCargo")}
          isLoading={isFetchingVistas}
        />

        <CustomSelectStandalone
          width="100%"
          label="TRX"
          options={trxOptions}
          value={filters.codTrx}
          onChange={handleSelect("codTrx")}
          isLoading={isFetchingVistas}
        />

        <CustomSelectStandalone
          width="100%"
          label="Observaciones"
          options={OBSERVATION_OPTIONS}
          value={filters.observaciones}
          onChange={handleSelect("observaciones")}
        />
      </div>

      {/* Fila de botones — centrada y separada */}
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
          className="btn btn-blue-dark h-[44px] min-w-[130px] flex items-center justify-center"
          onClick={handleRefresh}
        >
          Refrescar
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
