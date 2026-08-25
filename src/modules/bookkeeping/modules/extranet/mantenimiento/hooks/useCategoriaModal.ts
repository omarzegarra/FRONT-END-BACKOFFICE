import { useState } from "react";
import { toast } from "react-toastify";
import { actualizarCategoria, crearCategoria } from "../servicio/mantenimiento.service";
import { useAuthStore } from "@global/store/auth/useAuthStore";

export const useCategoriaModal = (onSuccess: () => void) => {
  const [isOpen, setIsOpen] = useState(false);
  const [nombre, setNombre] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const tipoPagoId = 1;
  const username = useAuthStore((state) => state.user);

  const open = () => setIsOpen(true);

  const close = () => {
    setIsOpen(false);
    setEditingId(null);
    setNombre("");
  };

  const openEdit = (categoria: any) => {
    setNombre(categoria.nombre);
    setEditingId(categoria.id);
    setIsOpen(true);
  };

  const onSubmit = async () => {
    if (!nombre.trim()) {
      toast.error("El nombre es obligatorio");
      return;
    }

    try {
      if (editingId) {
        await actualizarCategoria(editingId, {
          nombre,
          userName: username,
          estado: true,
        });

        toast.success("Categoría actualizada");
      } else {
        await crearCategoria({
          tipoPagoId,
          nombre,
          username,
        });

        toast.success("Categoría creada");
      }

      close();
      onSuccess();

    } catch (e: any) {
      toast.error(e?.response?.data?.message || "Error al crear categoría");
    }
  };

  return {
    isOpen,
    nombre,
    setNombre,
    open,
    openEdit,
    onClose: close,
    onSubmit,
    editingId,
  };
};