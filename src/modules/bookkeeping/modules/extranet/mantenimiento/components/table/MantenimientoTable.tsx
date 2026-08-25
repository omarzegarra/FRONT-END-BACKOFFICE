"use client";

import { MantenimientoItem } from "../../interfaces/mantenimiento.interface";
import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";

interface Props {
  data: MantenimientoItem[];
  loading: boolean;
  size: number;
  onEdit: (item: MantenimientoItem) => void;
  onDelete: (id: number) => void;
}

const MantenimientoTable: React.FC<Props> = ({ 
    data, 
    loading, 
    size,
    onEdit,
    onDelete }) => {

    const getEstadoBadge = (estado: boolean) => {
        return estado ? (
            <span className="px-3 py-1 text-xs font-medium rounded-full border border-green-500 text-green-700 bg-green-50">
            Activo
            </span>
        ) : (
            <span className="px-3 py-1 text-xs font-medium rounded-full border border-red-500 text-red-700 bg-red-50">
            Inactivo
            </span>
        );
    };

  return (
    <div className="bg-white rounded-xl shadow border border-gray-100 overflow-hidden">

      <table className="w-full text-sm">

        {/* HEADER */}
        <thead className="bg-[#0E1B4D] text-white text-xs uppercase tracking-wide">
          <tr>
            <th className="px-6 py-3 text-left">Tipo Pago</th>
            <th className="px-6 py-3 text-left">Entidad</th>
            <th className="px-6 py-3 text-left">Categoría</th>
            <th className="px-6 py-3 text-left">Estado</th>
            <th className="px-6 py-3 text-center">Acciones</th>
          </tr>
        </thead>

        {/* BODY */}
        <tbody className="divide-y">

          {loading && (
              <>
                {[...Array(size)].map((_, i) => (
                <tr key={i} className="animate-pulse">
                    <td className="px-6 py-4">
                    <div className="h-3 bg-gray-200 rounded w-20"></div>
                    </td>
                    <td className="px-6 py-4">
                    <div className="h-3 bg-gray-200 rounded w-40"></div>
                    </td>
                    <td className="px-6 py-4">
                    <div className="h-3 bg-gray-200 rounded w-20"></div>
                    </td>
                    <td className="px-6 py-4">
                    <div className="h-6 bg-gray-200 rounded-full w-16"></div>
                    </td>
                    <td className="px-6 py-4">
                    <div className="h-6 bg-gray-200 rounded w-16 mx-auto"></div>
                    </td>
                </tr>
                ))}
            </>
          )}

          {!loading && data.length === 0 && (
            <tr>
              <td colSpan={5} className="text-center py-8 text-gray-400">
                No hay resultados
              </td>
            </tr>
          )}

          {!loading && data.map((item) => (
            <tr
              key={item.id}
              className="hover:bg-blue-50 transition"
            >

              <td className="px-6 py-4 font-medium text-gray-800">
                {item.tipoPago}
              </td>

              <td className="px-6 py-4 text-gray-700">
                {item.entidad}
              </td>

              <td className="px-6 py-4 text-gray-500">
                {item.categoria || "-"}
              </td>

              <td className="px-6 py-4">
                {getEstadoBadge(item.estado)}
              </td>

              {/* ACCIONES PRO */}
              <td className="px-6 py-4 text-center">
                <div className="flex justify-center gap-2">

                  {/* EDITAR */}
                  <div className="relative">
                    <button 
                      onClick={() => onEdit(item)}
                      className="peer p-2 rounded-md hover:bg-[#0E1B4D] hover:text-white transition">
                      <PencilSquareIcon className="w-4 h-4" />
                    </button>

                    {/* Tooltip */}
                    <span className="absolute bottom-full mb-1 hidden peer-hover:block text-xs bg-gray-800 text-white px-2 py-1 rounded">
                      Editar
                    </span>
                  </div>

                  {/* ELIMINAR */}
                  <div className="relative">
                    <button 
                      onClick={() => onDelete(item.id)}
                      className="peer p-2 rounded-md hover:bg-[#0E1B4D] hover:text-white transition">
                      <TrashIcon className="w-4 h-4" />
                    </button>

                    {/* Tooltip */}
                    <span className="absolute bottom-full mb-1 hidden peer-hover:block text-xs bg-gray-800 text-white px-2 py-1 rounded">
                      Eliminar
                    </span>
                  </div>

                </div>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MantenimientoTable;