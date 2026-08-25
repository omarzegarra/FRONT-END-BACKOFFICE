"use client";

import { RowSelectProvider } from "@global/providers/RowSelectProvider";
import { FilterBoxDataPatrimony } from "./filterbox-patrimony/FilterBoxDataPatrimony";
import { TableDataPatrimony } from "./table-patrimony/TableDataPatrimony";
import { IPatrimonWithAccount } from "modules/conciliations/interfaces/response/patrimony.interface";

export const MainDataPatrimony = () => {
  return (
    <RowSelectProvider<IPatrimonWithAccount>>
      <div className="w-full min-h-dvh space-y-4">
        <FilterBoxDataPatrimony />
        <TableDataPatrimony />
      </div>
    </RowSelectProvider>
  );
};
