'use client';

import React from "react";
import InfoItem from "../shared/InfoItem";

interface DetalleProvisionModalProps {
  show: boolean;
  detalleProvision: any;
  loadingDetalle: boolean;
  puedeAprobar: boolean;
  yaAprobo: boolean;
  onClose: () => void;
  onAprobar: () => void;
  onPreviewDocumento: (id: number) => void;
  formatMonto: (monto: number) => string;
}

const DetalleProvisionModal: React.FC<DetalleProvisionModalProps> = ({
  show,
  detalleProvision,
  loadingDetalle,
  puedeAprobar,
  yaAprobo,
  onClose,
  onAprobar,
  onPreviewDocumento,
  formatMonto
}) => {

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-start justify-center z-70 overflow-y-auto p-4">

      <div className="bg-white rounded-2xl w-full max-w-[800px] max-h-[90vh] flex flex-col shadow-2xl overflow-hidden relative mt-10">

        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-700 z-10"
        >
          ✕
        </button>

        {loadingDetalle ? (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-[9999]">
            <div className="bg-white px-8 py-6 rounded-xl shadow-lg flex flex-col items-center">
              <div className="animate-spin h-10 w-10 border-4 border-blue-600 border-t-transparent rounded-full mb-4"></div>
              <span className="text-gray-700 font-medium">
                Cargando detalle...
              </span>
            </div>
          </div>
        ) : detalleProvision && (
          <>
            <div className="p-8 border-b">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                Detalle
              </h2>

              <div className="flex justify-between items-center">
                <div className="text-lg font-medium text-gray-800">
                  Nº Transacción:
                  <span className="font-bold ml-1">
                    {detalleProvision.idPreviope}
                  </span>
                </div>

                <span className="px-4 py-1 rounded-full text-sm font-semibold bg-yellow-100 text-yellow-800">
                  {detalleProvision.estado}
                </span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8">

              <div className="grid grid-cols-2 gap-x-10 gap-y-6 text-sm">

                <InfoItem
                  label="Fecha de gestión"
                  value={detalleProvision.fechRegistro}
                  icon="📅"
                />

                <InfoItem
                  label="Carta adjunta"
                  value={
                    <button
                      onClick={() =>
                        onPreviewDocumento(detalleProvision.idPreviope)
                      }
                      className="text-blue-600 underline hover:text-blue-800"
                    >
                      {detalleProvision.nombreArchivo}
                    </button>
                  }
                  icon="📄"
                />

                <InfoItem
                  label="Cta origen"
                  value={detalleProvision.cuenta}
                  icon="🏦"
                />

                <InfoItem
                  label="Originador"
                  value={detalleProvision.originador}
                  icon="👤"
                />

                <InfoItem
                  label="Moneda"
                  value={
                    detalleProvision.moneda === 1
                      ? "Soles"
                      : "Dólares"
                  }
                  icon="💰"
                />

                <InfoItem
                  label="Monto"
                  value={
                    <span className="text-lg font-semibold">
                      {detalleProvision.moneda === 1 ? "S/ " : "$ "}
                      {formatMonto(detalleProvision.monto)}
                    </span>
                  }
                  icon="💵"
                />

                <InfoItem
                  label="Total liberado"
                  value={
                    <span className="text-blue-600 font-semibold">
                      {detalleProvision.moneda === 1 ? "S/ " : "$ "}
                      {formatMonto(detalleProvision.totalLiberado || 0)}
                    </span>
                  }
                  icon="📤"
                />

                <InfoItem
                  label="Saldo disponible"
                  value={
                    <span className="text-green-600 font-semibold">
                      {detalleProvision.moneda === 1 ? "S/ " : "$ "}
                      {formatMonto(detalleProvision.saldoDisponible || 0)}
                    </span>
                  }
                  icon="💰"
                />

                <div className="col-span-2 mt-6">
                  <p className="text-gray-500 mb-3 font-medium">
                    Historial de liberaciones
                  </p>

                  {detalleProvision.movimientos?.length === 0 ? (
                    <p className="text-sm text-gray-400">
                      No hay liberaciones registradas
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {detalleProvision.movimientos.map((mov: any, index: number) => (
                        <div
                          key={index}
                          className="flex justify-between items-center p-4 rounded-xl bg-white shadow-sm hover:shadow-md transition"
                        >
                          <div className="flex flex-col">
                            <span className="text-sm text-gray-700 font-medium">
                              Liberación #{mov.idMovimiento}
                            </span>

                            <span className="text-xs text-gray-400">
                              {new Date(mov.fechaCreacion).toLocaleString('es-PE', {
                                day: '2-digit',
                                month: '2-digit',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit',
                                second: '2-digit',
                                hour12: false
                              })}
                            </span>

                            {mov.comentario && (
                              <span className="text-xs text-gray-500 italic">
                                {mov.comentario}
                              </span>
                            )}
                          </div>

                          <span className="text-sm font-semibold text-blue-600">
                            {detalleProvision.moneda === 1 ? "S/ " : "$ "}
                            {formatMonto(mov.monto)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Aprobadores */}
                <div className="col-span-2 mt-6">
                  <p className="text-gray-500 mb-3 font-medium">
                    Operaciones
                  </p>

                  <div className="space-y-3">
                    {detalleProvision.aprobadores?.map((aprobador: any, index: number) => {

                      const aprobado = aprobador.status === 1;

                      return (
                        <div key={index} className="flex items-center justify-between">

                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center">
                              <svg
                                className="w-4 h-4 text-gray-500"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.956 9.956 0 01-4-.8L3 20l.8-4A8.96 8.96 0 013 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                                />
                              </svg>
                            </div>

                            <span className="text-gray-800 font-medium">
                              {aprobador.nombre}
                            </span>
                          </div>

                          <span
                            className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${aprobado
                              ? "bg-green-100 text-green-800"
                              : "bg-yellow-100 text-yellow-800"
                              }`}
                          >
                            {aprobado
                              ? "Aprobado"
                              : "Pendiente aprobar"}
                            <svg
                              className="w-4 h-4 opacity-70"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.707a1 1 0 00-1.414-1.414L9 10.172 7.707 8.879a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            </div>

            <div
              className={`p-6 border-t flex items-center bg-white ${puedeAprobar || yaAprobo
                ? "justify-between"
                : "justify-end"
                }`}
            >
              <button
                onClick={onClose}
                className="px-6 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                Cerrar
              </button>

              {(puedeAprobar || yaAprobo) && (
                <div>
                  {puedeAprobar && (
                    <button
                      onClick={onAprobar}
                      className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                    >
                      Aprobar
                    </button>
                  )}

                  {yaAprobo && (
                    <span className="text-green-600 font-medium">
                      Ya aprobaste esta operación
                    </span>
                  )}
                </div>
              )}
            </div>
          </>
        )}

      </div>
    </div>
  );
};

export default DetalleProvisionModal;