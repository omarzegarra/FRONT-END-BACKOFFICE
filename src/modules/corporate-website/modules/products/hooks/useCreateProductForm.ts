"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState, useMemo } from "react";
import { toast } from "react-toastify";
import { getCreateProductSchema } from "../schemas/product.schema";
import type { CreateProductFormValues } from "../interfaces/CreateProductForm";
import { createProduct } from "../services/product.service";
import { formValuesToProductRequest } from "../adapters/product-request.adapter";

function getDefaultValues(): CreateProductFormValues {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  const creationDate = `${year}-${month}-${day}`;
  return {
    status: true,
    name: "",
    code: "",
    creationDate,
    image: null,
    objective: "",
    fondo: "",
    fondoId: "",
    tipo: "",
    tipoId: "",
    ruc: "",
    plazo: "",
    aPartirDe: "",
    fechaVigencia: "",
    rentabilidad: "",
    tipoFondoMutuo: "",
    plazoSugeridoInversion: "",
    disponibilidadRescate: "",
    inversionMinima: "",
    tiempoMinimoPermanencia: "",
    asignacionValorCuota: "",
    comisionSuscripcion: "",
    comisionUnificada: "",
    comisionVigencia: "",
    comisionRescate: "",
    introduccion: "",
    estructura: "",
    finalidad: "",
    ventajas: "",
  };
}

export function useCreateProductForm(companySlug: string) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(0);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [createdProductId, setCreatedProductId] = useState<number | undefined>(undefined);

  const schema = useMemo(
    () => getCreateProductSchema(companySlug),
    [companySlug],
  );

  const methods = useForm<CreateProductFormValues>({
    defaultValues: getDefaultValues(),
    resolver: yupResolver(schema) as any,
  });

  const usesDocumentsModal = companySlug === "saf" || companySlug === "sab" || companySlug === "st" || companySlug === "corfid";

  const onSubmit = methods.handleSubmit(async (data) => {
    setIsLoading(true);
    try {
      const requestBody = formValuesToProductRequest(data, companySlug);
      const response = await createProduct(requestBody) as any;
      const productData = response?.data?.data ?? response?.data ?? response;
      if (usesDocumentsModal) {
        setCreatedProductId(productData?.id ?? undefined);
        setIsSuccessModalOpen(true);
      } else {
        router.push(`/intranet/corporate-website/products/${companySlug}`);
      }
    } catch (error: any) {
      const status = error?.response?.status ?? error?.status;
      const message = error?.response?.data?.message ?? error?.message ?? "";
      if (status === 409) {
        methods.setError("code", { message });
      } else {
        console.error("Error creating product:", error);
      }
    } finally {
      setIsLoading(false);
    }
  }, (errors) => {
    if (errors.image) {
      toast.error(errors.image.message ?? "La imagen es obligatoria");
    }
  });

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
    activeTab,
    setActiveTab,
    isSuccessModalOpen,
    handleCloseSuccessModal,
    handleAddDocuments,
    createdProductId,
  };
}
