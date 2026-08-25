'use client';

import { RowSelectProvider } from "@global/providers/RowSelectProvider";
import { FilterBoxPrefichaFideicomiso } from "./FilterBoxPrefichaFideicomiso/FilterBoxPrefichaFideicomiso";
import { PrefichaFideicomisoTable } from "./PrefichaFideicomisoTable/PrefichaFideicomisoTable";

export const PrefichaFideicomisoContainer = () => {
    return (
        <RowSelectProvider>
            <div className="w-full space-y-4">
                <FilterBoxPrefichaFideicomiso/>
                <PrefichaFideicomisoTable/>
            </div>
        </RowSelectProvider>
    )
}