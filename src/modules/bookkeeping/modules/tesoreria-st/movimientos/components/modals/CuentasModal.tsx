'use client';

import React from "react";
import { getBankLogo } from "modules/bookkeeping/modules/provisiones/const/bankLogoMap";

interface CuentasModalProps {
  show: boolean;
  monedaModal: 'Soles' | 'Dólares' | null;
  cuentasFiltradas: any[];
  formatMonto: (monto: number) => string;
  onClose: () => void;
}

const CuentasModal: React.FC<CuentasModalProps> = ({
  show,
  monedaModal,
  cuentasFiltradas,
  formatMonto,
  onClose
}) => {

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-[800px] p-6 relative">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">
            Cuentas {monedaModal}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-xl"
          >
            ✕
          </button>
        </div>

        {/* Tabla */}
        <div className="max-h-[400px] overflow-y-auto">
          <table className="w-full text-sm">
            <thead className="border-b">
              <tr className="text-left text-gray-600">
                <th className="py-2">Banco</th>
                <th className="py-2">Cuenta</th>
                <th className="py-2 text-right">Saldo disponible</th>
                <th className="py-2 text-right">Saldo provisionado</th>
              </tr>
            </thead>
            <tbody>
              {cuentasFiltradas.length === 0 ? (
                <tr>
                  <td colSpan={3} className="text-center py-6 text-gray-400">
                    No hay cuentas con saldo disponible
                  </td>
                </tr>
              ) : (
                cuentasFiltradas.map((cuenta, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <img
                          src={getBankLogo(cuenta.codigoBanco)}
                          alt="Banco"
                          className="w-6 h-6 object-contain"
                        />
                        <span>{cuenta.nombreBanco}</span>
                      </div>
                    </td>
                    <td className="py-3">
                      {cuenta.cuentaOrigen}
                    </td>
                    <td className="py-3 text-right font-medium">
                      {monedaModal === 'Soles' ? 'S/ ' : '$ '}
                      {formatMonto(cuenta.saldoDisponible)}
                    </td>
                    {/* Saldo provisionado */}
                    <td className="py-3 text-right font-medium text-orange-600">
                      {monedaModal === 'Soles' ? 'S/ ' : '$ '}
                      {formatMonto(cuenta.saldoProvisionado || 0)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

export default CuentasModal;