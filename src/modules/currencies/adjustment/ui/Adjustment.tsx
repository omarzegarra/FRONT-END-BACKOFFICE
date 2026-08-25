"use client";

import { BoxBuyingSelling } from "./components/BoxBuyingSelling";
import { SelectProvider } from "./components/SelectProvider";
import { TableAdjustment } from "./components/Table/TableAdjustment";

export const Adjustment = () => {
  return (
    <section className="w-full mx-auto min-h-[calc(100vh-20rem)] bg-white mt-8 rounded-xl border-[#D1DDF1] border text-[#14205B] p-8 flex flex-col gap-8">
      <h1 className="text-center font-bold text-2xl text-blue-400">
        Tipo de Cambio proveedor
      </h1>
      <div className="flex flex-col">
        <SelectProvider
          clasNameContainer="max-w-[282px]"
          options={[
            { value: "provider1", label: "Proveedor 1" },
            { value: "provider2", label: "Proveedor 2" },
            { value: "provider3", label: "Proveedor 3" },
          ]}
          label="Proveedor"
        />
        <BoxBuyingSelling
          classNameContainer="mt-8"
        />
        <h2 className="font-medium text-lg text-blue-400 mt-8 mb-4">Configuración</h2>
        <TableAdjustment/>
      </div>
    </section>
  );
};
