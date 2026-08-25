"use client";

interface Props {
  isOpen: boolean;
  nombre: string;
  setNombre: (v: string) => void;
  onClose: () => void;
  onSubmit: () => void;
  editingId?: number | null;
}

const CategoriaModal: React.FC<Props> = ({
  isOpen,
  nombre,
  setNombre,
  onClose,
  onSubmit,
  editingId
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-[2px] flex items-center justify-center z-50">

      <div className="bg-white w-[420px] rounded-2xl shadow-xl overflow-hidden">

        {/* HEADER */}
        <div className="px-6 py-4 bg-white shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800">
            {editingId ? "Editar Categoría" : "Nueva Categoría"}
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            {editingId 
              ? "Actualiza los datos de la categoría"
              : "Registra una nueva categoría para entidades de pago"}
          </p>
        </div>

        {/* BODY */}
        <div className="p-6">

          <div>
            <label className="text-xs text-gray-500 mb-1 block">
              Nombre de la Categoría
            </label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm
                         focus:outline-none focus:ring-2 focus:ring-[#0E1B4D]
                         hover:border-gray-400"
            />
          </div>

        </div>

        {/* FOOTER */}
        <div className="flex justify-end gap-3 px-6 py-4 bg-white shadow-[0_-2px_6px_rgba(0,0,0,0.05)]">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm border rounded-lg text-gray-600
                       hover:bg-gray-100"
          >
            Cancelar
          </button>

          <button
            disabled={!nombre.trim()}
            onClick={onSubmit}
            className="px-5 py-2 text-sm bg-[#0E1B4D] text-white rounded-lg
                       hover:bg-[#1A2A6C] transition"
          >
            Guardar
          </button>
        </div>

      </div>
    </div>
  );
};

export default CategoriaModal;