"use client";

import { useState, useMemo, useCallback } from "react";
import { CompanyProduct, SafProduct } from "../interfaces/Products";

export function useProductsTable(allProducts: CompanyProduct[]) {
  const [activeFilters, setActiveFilters] = useState({
    fondo: "Todos",
    tipo: "Todos",
  });

  const [stagedFilters, setStagedFilters] = useState({
    fondo: "Todos",
    tipo: "Todos",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      const safProduct = product as SafProduct;

      const matchFondo =
        activeFilters.fondo === "Todos" ||
        safProduct.fondoId === activeFilters.fondo;
      const matchTipo =
        activeFilters.tipo === "Todos" ||
        safProduct.tipoId === activeFilters.tipo;

      return matchFondo && matchTipo;
    });
  }, [allProducts, activeFilters]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  const handleFilterChange = useCallback(
    (newFilters: Partial<typeof stagedFilters>) => {
      setStagedFilters((prev) => ({ ...prev, ...newFilters }));
    },
    [],
  );

  const handleApplyFilters = useCallback(() => {
    setActiveFilters(stagedFilters);
    setCurrentPage(1);
  }, [stagedFilters]);

  const handlePageChange = useCallback(
    (page: number) => {
      if (page >= 1 && page <= totalPages) {
        setCurrentPage(page);
      }
    },
    [totalPages],
  );

  return {
    filters: stagedFilters,
    currentPage,
    totalPages,
    paginatedProducts,
    totalItems: filteredProducts.length,
    handleFilterChange,
    handleApplyFilters,
    handlePageChange,
  };
}
