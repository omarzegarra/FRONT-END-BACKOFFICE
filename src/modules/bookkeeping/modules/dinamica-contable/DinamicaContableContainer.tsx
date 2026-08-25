'use client';

import { RowSelectProvider } from "@global/providers/RowSelectProvider";
import { FilterBoxDinamicaContable } from "./ui/filter-dinamica-contable/FilterBoxDinamicaContable";
import { DinamicaContableTable } from "./ui/table-dinamica-contable/DinamicaContableTable";
import { TablaTransacciones } from "./ui/tabla-transacciones/TablaTransacciones";

export const DinamicaContableContainer = () => {
    return(
        <RowSelectProvider>
            <div className="w-full space-y-4">
                <FilterBoxDinamicaContable/>
                {/* <DinamicaContableTable/> */}
                <TablaTransacciones/>
            </div>
        </RowSelectProvider>
    );
}