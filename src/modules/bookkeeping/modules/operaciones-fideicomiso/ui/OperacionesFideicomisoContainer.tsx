'use client';

import { RowSelectProvider } from "@global/providers/RowSelectProvider";
import { FilterBoxOperacionesFideicomiso } from "./FilterBoxOperacionesFideicomiso/FilterBoxOperacionesFideicomiso";
import { OperacionesFideicomisoTable } from "./OperacionesFideicomisoTable/OperacionesFideicomisoTable";
export const OperacionesFideicomisoContainer = () => {

    return (
        <RowSelectProvider>
            <div className="w-full space-y-4">
                <FilterBoxOperacionesFideicomiso/>
                <OperacionesFideicomisoTable/>
            </div>
        </RowSelectProvider>
    )

}