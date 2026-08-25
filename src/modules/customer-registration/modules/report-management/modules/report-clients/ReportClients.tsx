"use client";

import { FilterReportClients } from "./components/FilterReportClients/FilterReportClients";
import { TableReportClients } from "./components/TableReportClients/TableReportClients";

export const ReportClients = () => {
  return (
    <>
      <FilterReportClients />
      <TableReportClients />
    </>
  );
};
