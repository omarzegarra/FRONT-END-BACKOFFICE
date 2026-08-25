"use client";

import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";

interface EntidadItem {
  id: number;
  tipoPago: string;
  entidad: string;
  categoria?: string;
  estado: boolean;
}

interface Props {
  data: EntidadItem[];
  loading: boolean;
  size: number;
  onEdit: (item: EntidadItem) => void;
  onDelete: (id: number) => void;
}

const EntidadTable: React.FC<Props> = ({
  data,
  loading,
  size,
  onEdit,
  onDelete,
}) => {

  const getEstadoBadge = (estado: boolean) => (
    estado ? (
      <span className="px-3 py-1 text-xs rounded-full border border-green-500 text-green-700 bg-green-50">
        Activo
      </span>
    ) : (
      <span className="px-3 py-1 text-xs rounded-full border border-red-500 text-red-700 bg-red-50">
        Inactivo
      </span>
    )
  );

  return (
    <div className="bg-white rounded-xl shadow border overflow-hidden">

      <table className="w-full text-sm">

        <thead className="bg-[#0E1B4D] text-white text-xs uppercase">
          <tr>
            <th className="px-6 py-3 text-left">Tipo Pago</th>
            <th className="px-6 py-3 text-left">Entidad</th>
            <th className="px-6 py-3 text-left">Categoría</th>
            <th className="px-6 py-3 text-left">Estado</th>
            <th className="px-6 py-3 text-center">Acciones</th>
          </tr>
        </thead>

        <tbody className="divide-y">

          {loading && [...Array(size)].map((_, i) => (
            <tr key={i} className="animate-pulse">
              <td className="px-6 py-4"><div className="h-3 bg-gray-200 w-20" /></td>
              <td className="px-6 py-4"><div className="h-3 bg-gray-200 w-40" /></td>
              <td className="px-6 py-4"><div className="h-3 bg-gray-200 w-20" /></td>
              <td className="px-6 py-4"><div className="h-6 bg-gray-200 w-16 rounded-full" /></td>
              <td className="px-6 py-4"><div className="h-6 bg-gray-200 w-16 mx-auto" /></td>
            </tr>
          ))}

          {!loading && data.length === 0 && (
            <tr>
              <td colSpan={5} className="text-center py-8 text-gray-400">
                No hay resultados
              </td>
            </tr>
          )}

          {!loading && data.map((item) => (
            <tr key={item.id} className="hover:bg-blue-50">

              <td className="px-6 py-4">{item.tipoPago}</td>
              <td className="px-6 py-4">{item.entidad}</td>
              <td className="px-6 py-4">{item.categoria || "-"}</td>
              <td className="px-6 py-4">{getEstadoBadge(item.estado)}</td>

              <td className="px-6 py-4 text-center">
                <div className="flex justify-center gap-2">

                  <button
                    onClick={() => onEdit(item)}
                    className="p-2 hover:bg-[#0E1B4D] hover:text-white rounded"
                  >
                    <PencilSquareIcon className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onDelete(item.id)}
                    className="p-2 hover:bg-[#0E1B4D] hover:text-white rounded"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>

                </div>
              </td>

            </tr>
          ))}

        </tbody>
      </table>
    </div>
  );
};

export default EntidadTable;