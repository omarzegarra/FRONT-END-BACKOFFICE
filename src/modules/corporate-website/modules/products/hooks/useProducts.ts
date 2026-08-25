"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { useRouter, usePathname } from "next/navigation";
import type { ProductCompanyId, ProductsTabId } from "../interfaces/Products";

const TAB_PRODUCTOS: ProductsTabId = "productos";
const TAB_CONFIGURACION: ProductsTabId = "configuracion";
const PRODUCTS_BASE_PATH = "/intranet/corporate-website/products";

export function useProducts(companySlug?: string) {
  const router = useRouter();
  const pathname = usePathname();
  const isConfigTab = pathname.includes("/configuracion");
  const activeTabId: ProductsTabId = isConfigTab
    ? TAB_CONFIGURACION
    : TAB_PRODUCTOS;

  const [selectedCompanyId, setSelectedCompanyId] =
    useState<ProductCompanyId>("sab");

  const tabConfigs = useMemo(() => {
    if (companySlug) {
      return [
        {
          id: "productos" as const,
          label: "Productos",
          path: `${PRODUCTS_BASE_PATH}/${companySlug}`,
        },
        {
          id: "configuracion" as const,
          label: "Configuración",
          path: `${PRODUCTS_BASE_PATH}/${companySlug}/configuracion`,
        },
      ];
    }
    return [
      {
        id: "productos" as const,
        label: "Productos",
        path: PRODUCTS_BASE_PATH,
      },
      {
        id: "configuracion" as const,
        label: "Configuración",
        path: `${PRODUCTS_BASE_PATH}/configuracion`,
      },
    ];
  }, [companySlug]);

  useEffect(() => {
    const tab = tabConfigs.find((t) => t.id === activeTabId);
    if (tab && !pathname.startsWith(tab.path)) {
      router.replace(tab.path);
    }
  }, [activeTabId, pathname, router, tabConfigs]);

  const handleTabChange = useCallback(
    (id: string) => {
      const tab = tabConfigs.find((t) => t.id === id);
      if (tab) router.push(tab.path);
    },
    [router, tabConfigs],
  );

  return {
    selectedCompanyId,
    setSelectedCompanyId,
    activeTabId,
    handleTabChange,
    tabConfigs,
  };
}
