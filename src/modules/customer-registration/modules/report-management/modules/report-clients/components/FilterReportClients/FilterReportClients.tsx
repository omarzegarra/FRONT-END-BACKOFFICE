"use client";

import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomAutocomplete } from "@ui/Atoms/CustomAutocomplete/CustomAutocomplete";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { SearchIcon } from "@global/icons";
import { Skeleton } from "@mui/material";
import { useReportClientsFilters } from "../../hooks/useReportClientsFilters";
import { useExportReportClients } from "../../hooks/useExportReportClients";
import { ExcelIcon } from "modules/customer-registration/modules/report-management/utils/ExcelIcon";

export const FilterReportClients = () => {
  const {
    control,
    handleSubmit,
    onSubmit,
    onResetValues,
    watchCompany,
    dataCompanies,
    isFetchingCompanies,
    dataCustomerStatus,
    isFetchingCustomerStatus,
    dataOfficers,
    isFetchingOfficers,
    // canExport, // Validación: habilitar exportar solo después de buscar y deshabilitar al cambiar filtros
    getExportParams,
    watchDateFrom,
    watchDateTo,
  } = useReportClientsFilters();

  const { onExport } = useExportReportClients();

  return (
    <div className="bg-white rounded-[10px] w-full">
      <form
        className="px-[15px] py-4 lg:px-[26px]"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-4">
          {!isFetchingCompanies ? (
            <CustomSelectForms
              name="company"
              label="Empresa"
              control={control}
              options={dataCompanies}
              width="100%"
            />
          ) : (
            <Skeleton variant="rectangular" className="!h-[50px] w-full" />
          )}
          {!isFetchingCustomerStatus ? (
            <CustomSelectForms
              name="status"
              label="Estado"
              control={control}
              options={dataCustomerStatus}
              width="100%"
            />
          ) : (
            <Skeleton variant="rectangular" className="!h-[50px] w-full" />
          )}
          {!isFetchingOfficers ? (
            <CustomAutocomplete
              name="officer"
              label="Funcionario"
              control={control}
              options={dataOfficers}
              width="100%"
            />
          ) : (
            <Skeleton variant="rectangular" className="!h-[50px] w-full" />
          )}
          <CustomInput
            name="customerCode"
            label="Código de Cliente"
            control={control}
            width="100%"
            placeholder="Digite el codigo"
            type="number"
          />
          <CustomInput
            name="documentNumber"
            label="Número de Documento"
            control={control}
            width="100%"
            placeholder="Digite el numero"
          />
          <CustomInput
            name="clientName"
            label="Apellidos y Nombres"
            control={control}
            width="100%"
            placeholder="Digite el nombre"
          />
          <CustomDatePicker
            name="dateFrom"
            label="Fecha Desde"
            control={control}
            width="100%"
            maxDate={watchDateTo || false}
          />
          <CustomDatePicker
            name="dateTo"
            label="Fecha Hasta"
            control={control}
            width="100%"
            minDate={watchDateFrom || false}
          />
        </div>
        <div className="flex gap-x-3 mt-4">
          <CustomButton
            className="h-full transition-all duration-200 hover:brightness-110 hover:scale-[1.02] active:scale-95"
            variant="primary"
            type="submit"
            sizes="sm"
            disabled={!watchCompany}
          >
            <SearchIcon sx={{ fontSize: "17px", color: "white" }} />
            Buscar
          </CustomButton>

          <CustomButton
            type="button"
            variant="outline"
            sizes="sm"
            onClick={onResetValues}
            className="!h-full transition-all duration-200 hover:scale-[1.02] active:scale-95"
          >
            Limpiar
          </CustomButton>

          <CustomButton
            type="button"
            variant="none"
            onClick={() => onExport(getExportParams())}
            disabled={!watchCompany}
            // disabled={!canExport} // Validación: habilitar exportar solo después de buscar
            className="!h-full transition-all duration-200 hover:scale-[1.02] active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:bg-transparent"
          >
            <ExcelIcon width={43} height={43} />
          </CustomButton>
        </div>
      </form>
    </div>
  );
};
