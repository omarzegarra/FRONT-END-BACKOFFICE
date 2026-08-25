"use client";

import { FilterRisk } from "./components/Header/FilterRisk";
import { TableRisk } from "./components/Table/TableRisk";

export const RiskContainer = () => {
  return (
    <div className="flex flex-col gap-8">
      <FilterRisk/>
      <TableRisk/>
    </div>
  )
}
