import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useState, useMemo, useEffect } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { getCreateProductSchema } from "../schemas/product.schema";
import type { CreateProductFormValues } from "../interfaces/CreateProductForm";
import { getProductById, updateProduct } from "../services/product.service";
import { toast } from "react-toastify";
import {
  backendProductToFormValues,
  mapBackendProductToProduct,
} from "../adapters/product-response.adapter";
import { formValuesToProductRequest } from "../adapters/product-request.adapter";
import { PRODUCT_COMPANY_ID } from "../constants";

export function useEditProductForm(productId: string, companySlug: string) {
  const router = useRouter();
  const [product, setProduct] = useState<any>(null);
  const [activeTab, setActiveTab] = useState(0);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  const schema = useMemo(
    () => getCreateProductSchema(companySlug),
    [companySlug],
  );

  const methods = useForm<CreateProductFormValues>({
    resolver: yupResolver(schema) as any,
  });

  useEffect(() => {
    const fetchProduct = async () => {
      setIsFetching(true);
      try {
        const empresaId = PRODUCT_COMPANY_ID[companySlug] ?? 1;
        const backendProduct = await getProductById(productId, empresaId);
        setProduct(mapBackendProductToProduct(backendProduct));
        const formValues = backendProductToFormValues(backendProduct);
        methods.reset(formValues);
      } catch (error) {
        console.error("Error fetching product:", error);
        setProduct(null);
      } finally {
        setIsFetching(false);
      }
    };

    if (productId) {
      fetchProduct();
    }
  }, [productId, companySlug, methods]);

  const onSubmit = methods.handleSubmit(
    async (data) => {
      setIsLoading(true);
      try {
        const requestBody = formValuesToProductRequest(data, companySlug);
        console.log("Submitting product update:", requestBody);
        await updateProduct(productId, requestBody);
        toast.success("Cambios guardados con éxito");
        router.push(`/intranet/corporate-website/products/${companySlug}`);
      } catch (error) {
        console.error("Error updating product:", error);
        toast.error("Error al guardar los cambios. Inténtalo de nuevo.");
      } finally {
        setIsLoading(false);
      }
    },
    (errors) => {
      if (errors.image) {
        toast.error(errors.image.message ?? "La imagen es obligatoria");
      }
    },
  );

  const handleCloseSuccessModal = () => {
    setIsSuccessModalOpen(false);
    router.push(`/intranet/corporate-website/products/${companySlug}`);
  };

  const handleAddDocuments = () => {
    setIsSuccessModalOpen(false);
    setActiveTab(1);
  };

  return {
    methods,
    onSubmit,
    isLoading,
    isFetching,
    product,
    activeTab,
    setActiveTab,
    isSuccessModalOpen,
    handleCloseSuccessModal,
    handleAddDocuments,
    productIdNum: parseInt(productId, 10) || undefined,
  };
}
