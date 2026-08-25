"use client";

import { useState } from "react";
import { useConsultaVinculados } from "../hooks/useConsultaVinculados";
import { ConsultaVinculadosFilters } from "./ConsultaVinculadosFilters";
import { ConsultaVinculadosTable } from "./ConsultaVinculadosTable";
import { ConsultaVinculadosDetailModal } from "./ConsultaVinculadosDetailModal";

export const ConsultaVinculadosContainer = () => {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const {
    consultaList,
    isLoading,
    buscado,
    totalPages,
    totalElement,
    page,
    size,
    setUrlPage,
    buscar,
    limpiar,
  } = useConsultaVinculados();

  return (
    <div className="w-full">
      <ConsultaVinculadosFilters onBuscar={buscar} onLimpiar={limpiar} />

      <ConsultaVinculadosTable
        dataTable={consultaList}
        isLoading={isLoading}
        buscado={buscado}
        totalPages={totalPages}
        totalElement={totalElement}
        page={page}
        size={size}
        setUrlPage={setUrlPage}
        onVer={setSelectedId}
      />

      <ConsultaVinculadosDetailModal id={selectedId} onClose={() => setSelectedId(null)} />
    </div>
  );
};
