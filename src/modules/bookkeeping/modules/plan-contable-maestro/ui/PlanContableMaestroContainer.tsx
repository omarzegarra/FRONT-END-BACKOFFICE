'use client';

import { RowSelectProvider } from "@global/providers/RowSelectProvider";
import { PlanContableMaestroTable } from "./table-plan-contable-maestro/PlanContableMaestroTable";
import { FilterBoxPlanContableMaestro } from "./filterbox-plan-contable-maestro/FilterBoxPlanContableMaestro";

export const PlanContableMaestroContainer = () => {
    return (
        <RowSelectProvider>
            <div className="w-full space-y-4">
                <FilterBoxPlanContableMaestro/>
                <PlanContableMaestroTable/>
            </div>
        </RowSelectProvider>
    );
};