'use client';

import { RowSelectProvider } from "@global/providers/RowSelectProvider";
import { FilterBoxReportesContablesST } from "./filterbox-reportes-contable-st/FilterBoxReportesContablesST";
import { ReportesContablesSTTable } from "./table-reportes-contables-st/ReportesContablesSTTable";

export const ReportesContablesSTContainer = () => {
    return (
        <RowSelectProvider>
            <div className="w-full space-y-4">
                <FilterBoxReportesContablesST/>
                <ReportesContablesSTTable/>
            </div>
        </RowSelectProvider>
    )
}