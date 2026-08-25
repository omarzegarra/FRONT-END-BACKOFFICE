'use client';

import { RowSelectProvider } from "@global/providers/RowSelectProvider";
import { FilterBoxContratosComisiones } from "./ui/filterbox-contratos-comisiones/FilterboxContratosComisiones";
import { ContratosComisionesTable } from "./ui/table-contratos-comisiones/ContratosComisionesTable";

export const ContratosComisionesContainer = () => {
    return (
        <RowSelectProvider>
            <div className="w-full space-y-4">
                <FilterBoxContratosComisiones/>
                <ContratosComisionesTable/>
            </div>
        </RowSelectProvider>
    )
}