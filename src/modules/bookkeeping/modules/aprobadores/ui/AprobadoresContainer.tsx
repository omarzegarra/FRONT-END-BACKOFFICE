"use client";

import Select from "react-select";
import { useAprobadores } from "../hooks/useAprobadores";

const AprobadoresContainer: React.FC = () => {
  const {
    aprobador1,
    aprobador2,
    setAprobador1,
    setAprobador2,
    opcionesAprobador1,
    opcionesAprobador2,
    loading,
    saving,
    isValid,
    handleGuardar,
    handleCancel,
  } = useAprobadores();

  if (loading) return <div className="p-6">Cargando...</div>;

  return (
    <div className="w-full p-6">
      <h1 className="text-2xl font-bold mb-6">
        Configuración de Aprobadores
      </h1>

      <div className="bg-white shadow-md rounded-xl p-8 max-w-2xl">
        <div className="space-y-6">
          <div>
            <label className="block font-semibold mb-2">
              Aprobador Nivel 1
            </label>
            <Select
              options={opcionesAprobador1}
              value={aprobador1}
              onChange={(selected) => setAprobador1(selected)}
              isClearable
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Aprobador Nivel 2
            </label>
            <Select
              options={opcionesAprobador2}
              value={aprobador2}
              onChange={(selected) => setAprobador2(selected)}
              isClearable
            />
          </div>

          <div className="flex justify-end gap-4 pt-6">
            <button
              onClick={handleCancel}
              className="px-5 py-2 rounded-lg border"
            >
              Cancelar
            </button>

            <button
              disabled={!isValid || saving}
              onClick={handleGuardar}
              className={`px-6 py-2 rounded-lg text-white ${
                isValid
                  ? "bg-blue-600 hover:bg-blue-700"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              {saving ? "Guardando..." : "Guardar"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AprobadoresContainer;