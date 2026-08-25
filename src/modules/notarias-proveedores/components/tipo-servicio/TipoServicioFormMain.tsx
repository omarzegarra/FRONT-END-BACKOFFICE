"use client";

import { CircularProgress } from "@mui/material";
import { Controller } from "react-hook-form";
import { useTipoServicioForm } from "modules/notarias-proveedores/hooks/useTipoServicioForm";

export const TipoServicioFormMain = () => {
  const { control, handleSubmit, errors, onSubmit, isSaving, isEditing, loading, router } =
    useTipoServicioForm();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <CircularProgress />
      </div>
    );
  }

  return (
    <div className="w-full p-4 space-y-6 max-w-xl">
      <div className="bg-blue-700 text-white px-4 py-3 rounded-lg">
        <h1 className="font-semibold">
          {isEditing ? "Editar Tipo de Servicio" : "Nuevo Tipo de Servicio"}
        </h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl p-4 space-y-4">
        <div>
          <label className="text-xs text-gray-500 font-medium">Nombre:</label>
          <Controller
            name="nombre"
            control={control}
            rules={{ required: "El nombre es requerido" }}
            render={({ field }) => (
              <input
                {...field}
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="Nombre del tipo de servicio"
              />
            )}
          />
          {errors.nombre && <p className="text-red-500 text-xs mt-1">{errors.nombre.message}</p>}
        </div>

        <div>
          <label className="text-xs text-gray-500 font-medium">Cuenta Contable:</label>
          <Controller
            name="co_cuenta_cont"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="Código de cuenta contable"
              />
            )}
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-5 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors"
          >
            Volver
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-60 transition-colors flex items-center gap-2"
          >
            {isSaving && <CircularProgress size={16} sx={{ color: "white" }} />}
            {isEditing ? "Actualizar" : "Guardar"}
          </button>
        </div>
      </form>
    </div>
  );
};
