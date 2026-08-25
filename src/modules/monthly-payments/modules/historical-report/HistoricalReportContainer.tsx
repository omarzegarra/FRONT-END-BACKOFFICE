"use client";

import { toast } from "react-toastify";
import { FilterBoxHistoricalReport } from "./ui/FilterBoxHistoricalReport/FilterBoxHistoricalReport";
import { HistoricalReportTable } from "./ui/HistoricalReportTable/HistoricalReportTable";
import { useHistoricalReportData } from "modules/monthly-payments/hooks/useHistoricalReportData";
import { exportTableToCsv } from "modules/monthly-payments/adapter/export-csv.util";
import { HISTORICAL_REPORT_COLUMNS } from "modules/monthly-payments/const";
import { IHistoricalReportRow } from "modules/monthly-payments/interface/monthly-payments-ui.interface";

export const HistoricalReportContainer = () => {
  // React Query cachea por queryKey, así que este hook comparte data con la tabla.
  const { rows } = useHistoricalReportData();

  const handleDownload = () => {
    if (rows.length === 0) {
      toast.info("No hay registros para descargar.");
      return;
    }

    const headers = HISTORICAL_REPORT_COLUMNS.map((c) => c.label);

    exportTableToCsv<IHistoricalReportRow>({
      headers,
      rows,
      fileName: `reporte-gastos-historicos-${new Date().toISOString().slice(0, 10)}`,
      mapRow: (r) => [
        r.fondo,
        r.nombreFondo,
        r.trx,
        r.banco,
        r.moneda,
        r.estado,
        r.motivo,
        r.monto,
        r.saldoBanco,
        r.provisionActual,
        r.fechaProceso,
      ],
    });
  };

  return (
    <div className="w-full flex flex-col gap-4">
      <FilterBoxHistoricalReport onDownload={handleDownload} />
      <HistoricalReportTable />
    </div>
  );
};
