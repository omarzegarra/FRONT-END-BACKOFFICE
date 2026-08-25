"use client";

import { Skeleton } from "@mui/material";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { useTraspasoFinancialo } from "modules/values/hooks/useTraspasoFinancialo";
import { FilterTraspasoFinancialo } from "./components/FilterTraspasoFinancialo/FilterTraspasoFinancialo";
import { TableTraspasoFinancialo } from "./components/TableTraspasoFinancialo/TableTraspasoFinancialo";
import { RowSelectionProvider } from "@global/providers/RowSelectionProvider";

const TraspasoFinancialoContainer = () => {
  const {
    totalElement,
    size,
    page,
    totalPages,
    setUrlParams,
    isFetchingCustody,
    dataTableCustody,
    resetSelectRow,
    codigoCliente,
    setCodigoCliente,
    setFechaDesde,
    setFechaHasta,
    setCodObligado,
    setNumCarta,
    setNumValor,
    setIdIsin,
    invoiceState,
    setInvoiceState,
    setObservaciones,
    setIsSearched
  } = useTraspasoFinancialo();

  const handleSearch = (filters: {
    customer?: string;
    dateStart?: string;
    dateEnd?: string;
    required?: string;
    letterNumber?: string;
    valueNumber?: string;
    isin?: string;
    invoiceState?: string;
    observaciones?: string;
  }) => {
    setIsSearched(true);

    setCodigoCliente(filters.customer ? Number(filters.customer) : undefined);
    setFechaDesde(filters.dateStart || new Date().toISOString().split("T")[0]);
    setFechaHasta(filters.dateEnd || undefined);
    setCodObligado(filters.required ? Number(filters.required) : undefined);
    setNumCarta(filters.letterNumber || undefined);
    setNumValor(filters.valueNumber || undefined);
    setIdIsin(filters.isin || undefined);
    setInvoiceState(filters.invoiceState || undefined);
    setObservaciones(filters.observaciones || undefined);

    setUrlParams({ page: 1 });
  };

  return (
    <>
      <FilterTraspasoFinancialo
        dataLength={dataTableCustody.length}
        isPending={isFetchingCustody}
        onSearch={handleSearch}
      />
      {isFetchingCustody ? (
        <Skeleton variant="rectangular" width="100%" height="400px" />
      ) : (
        <TableTraspasoFinancialo dataTableCustody={dataTableCustody} />
      )}
      <div className="mt-[25px] mb-3 flex justify-between">
        {isFetchingCustody ? (
          <Skeleton variant="rectangular" width={200} height={48} />
        ) : (
          <TotalElementSelect
            totalElement={totalElement}
            setUrlParams={setUrlParams}
            size={size}
            clearRowSelect={resetSelectRow}
            lastOpntion={totalElement}
          />
        )}
        {isFetchingCustody ? (
          <Skeleton variant="rectangular" width={200} height={48} />
        ) : (
          <PaginationTable
            totalPages={totalPages}
            setUrlParams={setUrlParams}
            pageParams={page}
            clearRowSelect={resetSelectRow}
          />
        )}
      </div>
    </>
  );
};

export const TraspasoFinancialo = () => {
  return (
    <RowSelectionProvider>
      <TraspasoFinancialoContainer />
    </RowSelectionProvider>
  );
};
