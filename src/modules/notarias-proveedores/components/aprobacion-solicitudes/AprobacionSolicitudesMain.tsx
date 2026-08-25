"use client";

import { useRouter } from "next/navigation";
import { SolicitudesFilterBox } from "../solicitudes/filterbox/SolicitudesFilterBox";
import { AprobacionTable } from "./table/AprobacionTable";
import { useSolicitudesParams } from "../../store/useSolicitudesParams";

export const AprobacionSolicitudesMain = () => {
  const router = useRouter();
  const empresaId = useSolicitudesParams((state) => state.bodyRequest.empresaId);

  return (
    <div className="w-full min-h-dvh space-y-4 p-4">
      <SolicitudesFilterBox />
      {empresaId !== null ? (
        <AprobacionTable
          onVerDetalle={(id) => router.push(`/intranet/notarias/aprobacione-solicitudes/${id}`)}
          onVerPago={(id) => router.push(`/intranet/notarias/aprobacione-solicitudes/vista/${id}`)}
        />
      ) : (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-[#C8CEDD] bg-white py-16 text-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-[#C8CEDD]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
          </svg>
          <p className="text-sm font-medium text-[#3C4677]">Seleccione una empresa para ver las solicitudes</p>
          <p className="text-xs text-[#9FA4BC]">Use el filtro de empresa y presione &ldquo;Filtrar&rdquo; para cargar los resultados.</p>
        </div>
      )}
    </div>
  );
};
