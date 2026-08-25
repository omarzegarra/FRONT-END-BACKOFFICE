'use client';

import { RowSelectProvider } from "@global/providers/RowSelectProvider";
import { FilterBoxTipoServicioFideicomiso } from "./ui/FilterBoxTipoServicioFideicomiso/FilterBoxTipoServicioFideicomiso";
import { TipoServicioFideicomisoTable } from "./ui/TipoServicioFideicomisoTable/TipoServicioFideicomisoTable";

export const TipoServicioFideicomisoContainer = () => {
    return (
        <RowSelectProvider>
            <div className="w-full-space-y-4">
                <FilterBoxTipoServicioFideicomiso/>
                <TipoServicioFideicomisoTable/>
            </div>
        </RowSelectProvider>
    )
}