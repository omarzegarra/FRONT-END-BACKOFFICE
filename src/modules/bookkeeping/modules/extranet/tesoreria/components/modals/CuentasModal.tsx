'use client';

import React, { useState } from "react";
import { PencilIcon } from "@heroicons/react/24/outline";
import { getBankLogo } from "modules/bookkeeping/modules/provisiones/const/bankLogoMap";
import { toast } from "react-toastify";
import { actualizarSaldoOperativo } from "../../service/tesoreria.service";

interface CuentasModalProps {
  show: boolean;
  monedaModal: 'Soles' | 'Dólares' | null;
  cuentasFiltradas: any[];
  formatMonto: (monto: number) => string;
  onClose: () => void;

  codEmp?: number;
  usuario?: string;
  onRefresh?: () => void;

}

const CuentasModal: React.FC<CuentasModalProps> = ({
  show,
  monedaModal,
  cuentasFiltradas,
  formatMonto,
  onClose,
  codEmp,
  usuario,
  onRefresh
}) => {

  const [showEditarModal, setShowEditarModal] = useState(false);
  const [cuentaSeleccionada, setCuentaSeleccionada] = useState<any>(null);

  const [nuevoSaldo, setNuevoSaldo] = useState("")
  const [motivo, setMotivo] = useState("")
  const [loadingGuardar, setLoadingGuardar] = useState(false)

  if (!show) return null;

  const handleEditar = (cuenta: any) => {
    setCuentaSeleccionada(cuenta);
    setShowEditarModal(true);

    setNuevoSaldo(
      String(cuenta.saldoDisponible || 0)
    )

    setMotivo("")

  };

  const handleGuardarSaldo = async () => {

    if (!cuentaSeleccionada) return

    if (!nuevoSaldo || Number(nuevoSaldo) < 0) {
      toast.warning("Ingrese un saldo válido")
      return
    }

    if (!motivo.trim()) {
      toast.warning("Ingrese un motivo")
      return
    }

    try {

      setLoadingGuardar(true)

      await actualizarSaldoOperativo({
        codEmp: codEmp!,
        codigoCuenta: Number(cuentaSeleccionada.codigoCuenta),
        moneda:
          monedaModal === "Soles"
            ? 1
            : 2,
        nuevoSaldo: Number(nuevoSaldo),
        motivo,
        usuario: usuario || ""
      })

      toast.success("Saldo actualizado correctamente")

      setShowEditarModal(false)

      onRefresh?.()

    } catch (e) {

      toast.error("No se pudo actualizar el saldo")

    } finally {

      setLoadingGuardar(false)
    }
  }

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl shadow-xl w-[900px] p-6 relative">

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
                  <th className="py-2 text-center">Acciones</th>
                </tr>
              </thead>

              <tbody>
                {cuentasFiltradas.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="text-center py-6 text-gray-400"
                    >
                      No hay cuentas con saldo disponible
                    </td>
                  </tr>
                ) : (
                  cuentasFiltradas.map((cuenta, index) => (
                    <tr
                      key={index}
                      className="border-b hover:bg-gray-50"
                    >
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

                      <td className="py-3 text-right font-medium text-orange-600">
                        {monedaModal === 'Soles' ? 'S/ ' : '$ '}
                        {formatMonto(cuenta.saldoProvisionado || 0)}
                      </td>

                      <td className="py-3">
                        <div className="flex justify-center">
                          <button
                            onClick={() => handleEditar(cuenta)}
                            className="p-2 hover:bg-blue-600 hover:text-white rounded"
                          >
                            <PencilIcon className="w-4 h-4" />
                          </button>
                          <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block text-xs bg-gray-800 text-white px-2 py-1 rounded whitespace-nowrap">
                            Editar
                          </span>
                        </div>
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

      {/* MODAL EDITAR */}
      {showEditarModal && cuentaSeleccionada && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 backdrop-blur-sm">

          <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200">

            {/* HEADER */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-slate-50 to-white">

              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  Editar cuenta
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  Modifica los datos de la cuenta seleccionada
                </p>
              </div>

              <button
                onClick={() => setShowEditarModal(false)}
                className="h-9 w-9 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition"
              >
                ✕
              </button>
            </div>

            {/* BODY */}
            <div className="p-6 space-y-5">

              {/* Banco */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Banco
                </label>

                <div className="relative">
                  <input
                    disabled
                    value={cuentaSeleccionada.nombreBanco}
                    className="
                w-full rounded-xl border border-gray-200
                bg-gray-50 px-4 py-3
                text-gray-700
                focus:outline-none
              "
                  />
                </div>
              </div>

              {/* Cuenta */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Número de cuenta
                </label>

                <input
                  disabled
                  value={cuentaSeleccionada.cuentaOrigen}
                  className="
              w-full rounded-xl border border-gray-200
              bg-gray-50 px-4 py-3
              text-gray-700
              focus:outline-none
            "
                />
              </div>

              {/* Saldo */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Saldo disponible
                </label>

                <div className="relative">

                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
                    {monedaModal === 'Soles' ? 'S/' : '$'}
                  </span>

                  <input
                    type="number"
                    value={nuevoSaldo}
                    onChange={(e) => setNuevoSaldo(e.target.value)}
                    className="
                      w-full rounded-xl border border-gray-300
                      bg-white pl-12 pr-4 py-3
                      text-gray-900 font-medium
                      shadow-sm
                      transition-all
                      focus:border-blue-500
                      focus:ring-4
                      focus:ring-blue-100
                      outline-none
                    "
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Motivo del ajuste
                </label>

                <textarea
                  value={motivo}
                  onChange={(e) => setMotivo(e.target.value)}
                  rows={3}
                  placeholder="Ingrese el motivo del ajuste"
                  className="
                    w-full rounded-xl border border-gray-300
                    bg-white px-4 py-3
                    text-gray-900
                    shadow-sm
                    transition-all
                    focus:border-blue-500
                    focus:ring-4
                    focus:ring-blue-100
                    outline-none
                    resize-none
                  "
                />
              </div>

            </div>

            {/* FOOTER */}
            <div className="flex justify-end gap-3 px-6 py-5 border-t border-gray-100 bg-white">

              <button
                onClick={() => setShowEditarModal(false)}
                className="
            px-5 py-2.5 rounded-xl
            bg-white border border-gray-300
            text-gray-700 font-medium
            hover:bg-gray-100
            transition
          "
              >
                Cancelar
              </button>

              <button
                onClick={handleGuardarSaldo}
                disabled={loadingGuardar}
                className="
                px-5 py-2.5 rounded-xl
                bg-[#0F172A]
                text-white font-medium
                hover:bg-[#1E293B]
                shadow-lg shadow-slate-900/20
                transition
              "
              >
                {loadingGuardar
                  ? "Guardando..."
                  : "Guardar cambios"}
              </button>

            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default CuentasModal;