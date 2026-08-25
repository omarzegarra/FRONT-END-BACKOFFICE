'use client';

import { RowSelectProvider } from "@global/providers/RowSelectProvider";
import { FilterBoxMantenimientoFideicomiso } from "./FilterBoxMantenimientoFideicomiso/FilterBoxMantenimientoFideicomiso";
import { MantenimientoFideicomisoTable } from "./MantenimientoFideicomisoTable/MantenimientoFideicomisoTable";

export const MantenimientoFideicomisoContainer = () => {
    return (
        <RowSelectProvider>
            <div className="w-full space-y-4">
                <FilterBoxMantenimientoFideicomiso/>
                <MantenimientoFideicomisoTable/>
            </div>
        </RowSelectProvider>
    )
}