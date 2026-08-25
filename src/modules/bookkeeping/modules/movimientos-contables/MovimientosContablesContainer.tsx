'use client';

import { RowSelectProvider } from "@global/providers/RowSelectProvider"
import { FilterBoxMovimientosContables } from "./ui/filterbox-movimientos-contables/FilterBoxMovimientosContables"
import { MovimientosContablesTable } from "./ui/table-movimientos-contables/MovimientosContablesTable";

export const MovimientosContablesContainer = () => {
    return (
        <RowSelectProvider>
            <div className="w-full space-y-4">
                <FilterBoxMovimientosContables/>
                <MovimientosContablesTable/>
            </div>
        </RowSelectProvider>
    )
}