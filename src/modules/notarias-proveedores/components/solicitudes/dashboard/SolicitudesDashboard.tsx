"use client";

import { useState } from "react";
import { PieChart } from "@mui/x-charts/PieChart";
import { CircularProgress } from "@mui/material";
import { useSolicitudesParams } from "modules/notarias-proveedores/store/useSolicitudesParams";
import { useGetSolicitudesQuery } from "modules/notarias-proveedores/hooks/useGetSolicitudesQuery";

const buildPieData = (record: Record<string, number>) =>
  Object.entries(record).map(([label, value], id) => ({ id, label, value }));

export const SolicitudesDashboard = () => {
  const [expanded, setExpanded] = useState(false);
  const bodyRequest = useSolicitudesParams((s) => s.bodyRequest);
  const pagination = useSolicitudesParams((s) => s.pagination);

  const { resumen, isFetchingResumen } = useGetSolicitudesQuery(bodyRequest, pagination, {
    enableResumen: expanded,
  });

  const hasData =
    Object.keys(resumen.agrupadoPorEstado).length > 0 ||
    Object.keys(resumen.agrupadoPorRazonSocial).length > 0;

  return (
    <div className="bg-white rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
      >
        <span>Resumen</span>
        <span className="text-gray-400">{expanded ? "▲" : "▼"}</span>
      </button>

      {expanded && (
        <div className="px-4 pb-4">
          {isFetchingResumen && !hasData ? (
            <div className="flex items-center justify-center py-8 gap-2 text-sm text-gray-500">
              <CircularProgress size={18} />
              <span>Cargando resumen...</span>
            </div>
          ) : !hasData ? (
            <p className="text-sm text-gray-500 py-4 text-center">Sin datos para mostrar.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.keys(resumen.agrupadoPorEstado).length > 0 && (
                <div>
                  <p className="text-sm font-semibold text-gray-600 mb-2">Solicitudes por estado</p>
                  <PieChart
                    series={[{ data: buildPieData(resumen.agrupadoPorEstado) }]}
                    width={400}
                    height={220}
                  />
                </div>
              )}
              {Object.keys(resumen.agrupadoPorRazonSocial).length > 0 && (
                <div>
                  <p className="text-sm font-semibold text-gray-600 mb-2">Solicitudes por empresa</p>
                  <PieChart
                    series={[{ data: buildPieData(resumen.agrupadoPorRazonSocial) }]}
                    width={400}
                    height={220}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
