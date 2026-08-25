'use client';

import { RowSelectProvider } from "@global/providers/RowSelectProvider";
import { FilterBoxPlanCuentas } from "./ui/filterbox-plan-cuentas/FilterBoxPlanCuentas";
import { PlanCuentasTable } from "./ui/table-plan-cuentas/PlanCuentasTable";

export const PlanCuentasContainer = () => {
    return (
        <RowSelectProvider>
            <div className="w-full space-y-4">
                <FilterBoxPlanCuentas/>
                <PlanCuentasTable/>
            </div>
        </RowSelectProvider>
    )
}