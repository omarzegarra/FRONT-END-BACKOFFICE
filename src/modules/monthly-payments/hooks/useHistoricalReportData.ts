import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getTrxConSaldoService } from "../service/monthly-payments.service";
import { formatHistoricalReportAdapter } from "../adapter/format-combos-historical.adapter";
import { useHistoricalReportStore } from "../store/useHistoricalReportStore";
import { ITrxConSaldoParams } from "../interface/monthly-payments.interface";

export const useHistoricalReportData = () => {
  const appliedFilters = useHistoricalReportStore((s) => s.appliedFilters);
  const page = useHistoricalReportStore((s) => s.page);
  const size = useHistoricalReportStore((s) => s.size);

  const [totalPages, setTotalPages] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);

  const { data = [], isFetching } = useQuery({
    queryKey: ["trx-con-saldo", { appliedFilters, page, size }],
    queryFn: async () => {
      const params: ITrxConSaldoParams = {
        pagina: page,
        tamPagina: size === -1 ? 500 : size,
      };
      if (appliedFilters.fondo) params.fondo = appliedFilters.fondo;
      if (appliedFilters.moneda) params.moneda = appliedFilters.moneda;
      if (appliedFilters.estado) params.estado = appliedFilters.estado;
      if (appliedFilters.periodo) params.periodo = appliedFilters.periodo;

      const response = await getTrxConSaldoService(params);
      setTotalPages(response.data?.pagination?.totalPages ?? 0);
      setTotalRecords(response.data?.pagination?.totalRecords ?? 0);
      return formatHistoricalReportAdapter(response.data?.pageList ?? []);
    },
  });

  return {
    rows: data,
    isFetching,
    totalPages,
    totalRecords,
  };
};
