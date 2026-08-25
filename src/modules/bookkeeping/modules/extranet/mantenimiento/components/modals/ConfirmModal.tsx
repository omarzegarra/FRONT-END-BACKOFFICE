"use client";

import { ExclamationTriangleIcon, XMarkIcon } from "@heroicons/react/24/outline";

interface Props {
  isOpen: boolean;
  title: string;
  message: string;
  loading?: boolean;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmModal: React.FC<Props> = ({
  isOpen,
  title,
  message,
  loading = false,
  confirmText = "Confirmar",
  cancelText = "Cancelar",
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-[2px] flex items-center justify-center z-50">
      <div className="bg-white w-[460px] rounded-2xl shadow-xl p-8 relative">

        {/* CERRAR */}
        <button
          onClick={onCancel}
          disabled={loading}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 disabled:opacity-50"
        >
          <XMarkIcon className="w-5 h-5" />
        </button>

        {/* ICONO */}
        <div className="flex justify-center mb-4">
          <div className="w-14 h-14 rounded-full bg-yellow-100 flex items-center justify-center">
            <ExclamationTriangleIcon className="w-7 h-7 text-yellow-500" />
          </div>
        </div>

        {/* TEXTO */}
        <h2 className="text-center text-xl font-semibold text-[#1E2A5A] mb-2">
          {title}
        </h2>

        <p className="text-center text-sm text-gray-500 mb-6">
          {message}
        </p>

        {/* BOTONES */}
        <div className="flex gap-4">
          <button
            onClick={onCancel}
            disabled={loading}
            className="flex-1 py-3 text-sm font-medium rounded-lg border border-blue-600 text-blue-600 hover:bg-blue-50 disabled:opacity-50"
          >
            {cancelText}
          </button>

          <button
            onClick={onConfirm}
            disabled={loading}
            className="flex-1 py-3 text-sm font-medium rounded-lg bg-blue-600 text-white hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Procesando..." : confirmText}
          </button>
        </div>

      </div>
    </div>
  );
};

export default ConfirmModal;