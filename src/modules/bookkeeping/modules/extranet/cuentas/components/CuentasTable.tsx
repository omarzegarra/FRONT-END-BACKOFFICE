import React from "react";
import { CuentaRow } from "../hooks/useCuentasTable";

interface Props {
  data: CuentaRow[];
  loading: boolean;
  onVerMovimientos: (row: CuentaRow) => void;
}

const formatMoney = (value: number) => {
  return value.toLocaleString("es-PE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
};

const CuentasTableCard: React.FC<Props> = ({ data, loading, onVerMovimientos }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">

      {/* Estado loading */}
      {loading && (
        <div className="text-center py-10 text-blue-600 font-medium">
          Buscando detalle de cuenta...
        </div>
      )}

      {/* Sin datos */}
      {!loading && data.length === 0 && (
        <div className="text-center py-10 text-gray-500">
          Seleccione una cuenta y presione <b>Buscar</b>
        </div>
      )}

      {/* Tabla */}
      {!loading && data.length > 0 && (
        <div className="overflow-x-auto">

          <table className="w-full text-sm border-collapse">

            {/* Header */}
            <thead className="bg-slate-200 text-slate-700 text-sm">
              <tr>
                <th className="p-3 text-left font-semibold">Nombre del banco</th>
                <th className="p-3 text-left font-semibold">Tipo de cuenta</th>
                <th className="p-3 text-left font-semibold">Moneda</th>
                <th className="p-3 text-left font-semibold">N° de cuenta</th>
                <th className="p-3 text-left font-semibold">N° de cuenta interbancaria</th>
                <th className="p-3 text-left font-semibold">Saldo disponible</th>
                <th className="p-3 text-left font-semibold">Saldo contable</th>
                <th className="p-3 text-left font-semibold">Saldo provisionado</th>
                <th className="p-3 text-left font-semibold">Movimientos</th>
              </tr>
            </thead>

            {/* Body */}
            <tbody>
              {data.map((row, index) => (
                <tr
                  key={index}
                  className="border-t hover:bg-slate-50 transition"
                >
                  <td className="p-3">
                    {row.banco}
                  </td>

                  <td className="p-3">
                    {row.tipoCuenta}
                  </td>

                  <td className="p-3">
                    {row.moneda}
                  </td>

                  <td className="p-3">
                    {row.numeroCuenta}
                  </td>

                  <td className="p-3">
                    {row.numeroInterbancaria || "-"}
                  </td>

                  <td className="p-3">
                    {formatMoney(row.saldoDisponible)}
                  </td>

                  <td className="p-3">
                    {formatMoney(row.saldoContable)}
                  </td>

                  <td className="p-3">
                    {formatMoney(row.saldoProvisionado)}
                  </td>

                  <td className="p-3">
                    <button
                      onClick={() => onVerMovimientos(row)}
                      className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 active:scale-95 transition text-white px-3 py-1.5 rounded-md text-sm shadow-sm"
                    >
                      
                      Ver movimientos
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}
    </div>
  );
};

export default CuentasTableCard;