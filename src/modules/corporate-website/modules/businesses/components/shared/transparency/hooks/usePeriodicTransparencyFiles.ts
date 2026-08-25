"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";
import {
  getTransparencyPeriodicFiles,
  createTransparencyPeriodicFile,
  updateTransparencyPeriodicFile,
  deleteTransparencyPeriodicFile,
} from "../../../../services/transparency.service";
import type { ApiTransparencyPeriodicFile } from "../../../../types/transparency-api.types";

export function usePeriodicTransparencyFiles(companyId: number) {
  const [items, setItems] = useState<ApiTransparencyPeriodicFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] =
    useState<ApiTransparencyPeriodicFile | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);
  const setLoader = useLoaderStore((state) => state.setLoader);

  const fetchItems = useCallback(async () => {
    if (!companyId) return;
    setLoading(true);
    try {
      const data = await getTransparencyPeriodicFiles(companyId);
      setItems(data);
    } catch (error) {
      console.error("Error fetching periodic transparency files:", error);
    } finally {
      setLoading(false);
    }
  }, [companyId]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const openAddModal = useCallback(() => {
    setEditingItem(null);
    setModalOpen(true);
  }, []);

  const openEditModal = useCallback((item: ApiTransparencyPeriodicFile) => {
    setEditingItem(item);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setEditingItem(null);
  }, []);

  const submit = useCallback(
    async (data: { title: string; periodo: string; filePath: string }) => {
      setLoader(true);
      try {
        if (editingItem) {
          await updateTransparencyPeriodicFile(companyId, editingItem.id, data);
          toast.success("Documento actualizado correctamente");
        } else {
          await createTransparencyPeriodicFile(companyId, data);
          toast.success("Documento agregado correctamente");
        }
        closeModal();
        await fetchItems();
        return true;
      } catch (error) {
        console.error("Error saving periodic transparency file:", error);
        toast.error("Error al guardar el documento");
        return false;
      } finally {
        setLoader(false);
      }
    },
    [companyId, editingItem, closeModal, fetchItems, setLoader],
  );

  const requestDelete = useCallback((id: number) => setPendingDeleteId(id), []);

  const cancelDelete = useCallback(() => {
    if (deleting) return;
    setPendingDeleteId(null);
  }, [deleting]);

  const confirmDelete = useCallback(async () => {
    if (!pendingDeleteId) return;
    setDeleting(true);
    setLoader(true);
    try {
      await deleteTransparencyPeriodicFile(companyId, pendingDeleteId);
      toast.success("Documento eliminado correctamente");
      setPendingDeleteId(null);
      await fetchItems();
    } catch (error) {
      console.error("Error deleting periodic transparency file:", error);
      toast.error("Error al eliminar el documento");
    } finally {
      setDeleting(false);
      setLoader(false);
    }
  }, [companyId, pendingDeleteId, fetchItems, setLoader]);

  return {
    items,
    loading,
    modalOpen,
    editingItem,
    openAddModal,
    openEditModal,
    closeModal,
    submit,
    isDeleteModalOpen: pendingDeleteId !== null,
    deleting,
    requestDelete,
    cancelDelete,
    confirmDelete,
  };
}
