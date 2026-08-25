"use client";

import { useEffect, useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { PRODUCT_COMPANIES, PRODUCT_COMPANY_ID } from "../constants";
import { getProductsPage, deleteProduct } from "../services/product.service";
import { mapProductPageToProductList } from "../adapters/product-response.adapter";
import type {
  CompanyProduct,
  ProductCompanyId,
  SafProduct,
} from "../interfaces/Products";

const PRODUCTS_BASE_PATH = "/intranet/corporate-website/products";
const VALID_SLUGS = PRODUCT_COMPANIES.map((company) => company.slug);

export function useProductsCompany(companySlug?: string) {
  const router = useRouter();
  const [products, setProducts] = useState<(CompanyProduct | SafProduct)[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [totalItems, setTotalItems] = useState(0);

  const isValidCompanySlug = !!companySlug && VALID_SLUGS.includes(companySlug);

  const fetchProducts = useCallback(async () => {
    if (!companySlug || !isValidCompanySlug) return;

    setIsLoading(true);
    try {
      const empresaId = PRODUCT_COMPANY_ID[companySlug];
      const response = await getProductsPage({
        page: 0,
        size: 100,
        empresaId,
      });

      const { productList, totalElements } =
        mapProductPageToProductList(response);
      setProducts(productList);
      setTotalItems(totalElements);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setIsLoading(false);
    }
  }, [companySlug, isValidCompanySlug]);

  useEffect(() => {
    if (companySlug && !isValidCompanySlug) {
      router.replace(PRODUCTS_BASE_PATH);
      return;
    }
    fetchProducts();
  }, [companySlug, isValidCompanySlug, router, fetchProducts]);

  const companyLabel = companySlug?.toUpperCase() ?? "";

  const handleSelectCompany = useCallback(
    (id: ProductCompanyId, goToConfig = false) => {
      const company = PRODUCT_COMPANIES.find((c) => c.id === id);

      if (company) {
        const base = `${PRODUCTS_BASE_PATH}/${company.slug}`;
        router.push(goToConfig ? `${base}/configuracion` : base);
      }
    },
    [router],
  );

  const handleCreateProduct = useCallback(() => {
    if (!companySlug || !isValidCompanySlug) return;

    router.push(`${PRODUCTS_BASE_PATH}/${companySlug}/create`);
  }, [companySlug, isValidCompanySlug, router]);

  const handleEditProduct = useCallback(
    (product: CompanyProduct) => {
      if (!companySlug || !isValidCompanySlug) return;

      router.push(`${PRODUCTS_BASE_PATH}/${companySlug}/edit/${product.id}`);
    },
    [companySlug, isValidCompanySlug, router],
  );

  const handleDeleteProduct = useCallback(
    async (product: CompanyProduct) => {
      if (!companySlug || !isValidCompanySlug) return;

      try {
        const empresaId = PRODUCT_COMPANY_ID[companySlug];
        await deleteProduct(product.id, empresaId);
        await fetchProducts();
      } catch (error) {
        console.error("Error eliminando producto:", error);
      }
    },
    [companySlug, isValidCompanySlug, fetchProducts],
  );

  return {
    isValidCompanySlug,
    companyLabel,
    products,
    isLoading,
    totalItems,
    handleSelectCompany,
    handleCreateProduct,
    handleEditProduct,
    handleDeleteProduct,
    refreshProducts: fetchProducts,
  };
}
