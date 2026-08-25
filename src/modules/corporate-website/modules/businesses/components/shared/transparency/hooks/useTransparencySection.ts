"use client";

import { useState, useCallback } from "react";
import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";
import {
  deleteTransparencyDocument,
  deleteTransparencyCategory,
} from "../../../../services/transparency.service";
import type {
  TransparencyCategory,
  TransparencyDocumentItem,
  BusinessProfileTransparencySection,
} from "../../../../interfaces/BusinessProfile";

const defaultItem: TransparencyDocumentItem = {
  isVisible: false,
  documentName: "",
  documentUrl: "",
  fileName: "",
};

function createCategoryWithStructure(title: string): TransparencyCategory {
  return {
    title,
    visible: true,
    items: [{ ...defaultItem }],
  };
}

export const CATEGORIES_PAGE_SIZE = 5;

interface UseTransparencySectionParams {
  data: BusinessProfileTransparencySection | null;
  onChange: (
    patch: Partial<BusinessProfileTransparencySection>,
    meta?: { isAutoSave?: boolean }
  ) => void;
  companyId?: number;
}

export function useTransparencySection({ data, onChange, companyId = 0 }: UseTransparencySectionParams) {
  const [expandedCategoryIndex, setExpandedCategoryIndex] = useState(-1);
  const [addCategoryModalOpen, setAddCategoryModalOpen] = useState(false);
  const [pendingRemove, setPendingRemove] = useState<
    | { kind: "document"; catIndex: number; itemIndex: number }
    | { kind: "category"; catIndex: number }
    | null
  >(null);
  const [removingPending, setRemovingPending] = useState(false);
  const [categoryPage, setCategoryPage] = useState(0);
  const setLoader = useLoaderStore((state) => state.setLoader);

  const setCategories = useCallback(
    (
      categories: TransparencyCategory[],
      meta?: { isAutoSave?: boolean }
    ) => onChange({ categories }, meta),
    [onChange],
  );

  const updateCategory = useCallback(
    (catIndex: number, patch: Partial<TransparencyCategory>) => {
      if (!data) return;
      const next = data.categories.map((c, i) =>
        i === catIndex ? { ...c, ...patch } : c,
      );
      const isAutoSave = "visible" in patch && Object.keys(patch).length === 1;
      setCategories(next, { isAutoSave });
    },
    [data, setCategories],
  );

  const updateItem = useCallback(
    (
      catIndex: number,
      itemIndex: number,
      patch: Partial<TransparencyDocumentItem>,
    ) => {
      if (!data) return;
      const cat = data.categories[catIndex];
      const nextItems = cat.items.map((it, i) =>
        i === itemIndex ? { ...it, ...patch } : it,
      );
      updateCategory(catIndex, { items: nextItems });
    },
    [data, updateCategory],
  );

  const addItem = useCallback(
    (catIndex: number) => {
      if (!data) return;
      const cat = data.categories[catIndex];
      updateCategory(catIndex, { items: [...cat.items, { ...defaultItem }] });
    },
    [data, updateCategory],
  );

  const removeItemLocally = useCallback(
    (catIndex: number, itemIndex: number) => {
      if (!data) return;
      const cat = data.categories[catIndex];
      updateCategory(catIndex, {
        items: cat.items.filter((_, i) => i !== itemIndex),
      });
    },
    [data, updateCategory],
  );

  const removeCategoryLocally = useCallback(
    (catIndex: number) => {
      if (!data) return;
      setCategories(data.categories.filter((_, i) => i !== catIndex));
    },
    [data, setCategories],
  );

  const removeItem = useCallback(
    (catIndex: number, itemIndex: number) => {
      if (!data) return;
      const item = data.categories[catIndex].items[itemIndex];

      if (item.documentId && companyId > 0) {
        setPendingRemove({ kind: "document", catIndex, itemIndex });
        return;
      }

      removeItemLocally(catIndex, itemIndex);
    },
    [data, companyId, removeItemLocally],
  );

  const removeCategory = useCallback(
    (catIndex: number) => {
      if (!data) return;
      const category = data.categories[catIndex];

      if (category.categoryId && companyId > 0) {
        setPendingRemove({ kind: "category", catIndex });
        return;
      }

      removeCategoryLocally(catIndex);
    },
    [data, companyId, removeCategoryLocally],
  );

  const cancelRemovePending = useCallback(() => {
    if (removingPending) return;
    setPendingRemove(null);
  }, [removingPending]);

  const confirmRemovePending = useCallback(async () => {
    if (!data || !pendingRemove) return;

    setRemovingPending(true);
    setLoader(true);
    try {
      if (pendingRemove.kind === "document") {
        const { catIndex, itemIndex } = pendingRemove;
        const documentId = data.categories[catIndex]?.items[itemIndex]?.documentId;
        if (!documentId) {
          setPendingRemove(null);
          return;
        }
        await deleteTransparencyDocument(companyId, documentId);
        toast.success("Documento eliminado correctamente");
        removeItemLocally(catIndex, itemIndex);
      } else {
        const { catIndex } = pendingRemove;
        const categoryId = data.categories[catIndex]?.categoryId;
        if (!categoryId) {
          setPendingRemove(null);
          return;
        }
        await deleteTransparencyCategory(companyId, categoryId);
        toast.success("Categoría eliminada correctamente");
        removeCategoryLocally(catIndex);
      }
      setPendingRemove(null);
    } catch (error) {
      console.error("Error deleting transparency item:", error);
      toast.error(
        pendingRemove.kind === "document"
          ? "Error al eliminar el documento"
          : "Error al eliminar la categoría",
      );
    } finally {
      setRemovingPending(false);
      setLoader(false);
    }
  }, [data, pendingRemove, companyId, removeItemLocally, removeCategoryLocally, setLoader]);

  const moveItem = useCallback(
    (catIndex: number, itemIndex: number, delta: number) => {
      if (!data) return;
      const cat = data.categories[catIndex];
      const next = [...cat.items];
      const target = itemIndex + delta;
      if (target < 0 || target >= next.length) return;
      [next[itemIndex], next[target]] = [next[target], next[itemIndex]];
      updateCategory(catIndex, { items: next });
    },
    [data, updateCategory],
  );

  const isCategoryExpanded = useCallback(
    (index: number) => expandedCategoryIndex === index,
    [expandedCategoryIndex],
  );

  const toggleCategory = useCallback(
    (index: number) =>
      setExpandedCategoryIndex((prev) => (prev === index ? -1 : index)),
    [],
  );

  const handleOpenAddCategory = useCallback(
    () => setAddCategoryModalOpen(true),
    [],
  );

  const handleCloseAddCategory = useCallback(
    () => setAddCategoryModalOpen(false),
    [],
  );

  const handleConfirmAddCategory = useCallback(
    (categoryName: string) => {
      if (!data) return;
      const newCategory = createCategoryWithStructure(categoryName);
      const newIndex = data.categories.length;
      setCategories([...data.categories, newCategory]);
      setExpandedCategoryIndex(newIndex);
      setCategoryPage(Math.floor(newIndex / CATEGORIES_PAGE_SIZE));
      setAddCategoryModalOpen(false);
    },
    [data, setCategories],
  );

  const totalCategoryPages = data
    ? Math.max(1, Math.ceil(data.categories.length / CATEGORIES_PAGE_SIZE))
    : 1;

  return {
    data,
    expandedCategoryIndex,
    addCategoryModalOpen,
    categoryPage,
    totalCategoryPages,
    setCategoryPage,
    isCategoryExpanded,
    toggleCategory,
    updateCategory,
    updateItem,
    addItem,
    removeItem,
    removeCategory,
    moveItem,
    handleOpenAddCategory,
    handleCloseAddCategory,
    handleConfirmAddCategory,
    isRemoveModalOpen: pendingRemove !== null,
    removingPending,
    removePendingKind: pendingRemove?.kind ?? null,
    cancelRemovePending,
    confirmRemovePending,
  };
}
