"use client";

import { Box, Button } from "@mui/material";
import { FormProvider } from "react-hook-form";
import { useRouter } from "next/navigation";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { PageHeader } from "modules/corporate-website/shared/PageHeader";
import { LIST_SECTION_STYLES } from "modules/corporate-website/constants";

const PRODUCTS_BASE_PATH = "/intranet/corporate-website/products";
import {
  SabCreateProductForm,
  SafCreateProductForm,
  StCreateProductForm,
  CorfidCreateProductForm,
  ProductCreatedSuccessModal,
} from "../components";
import { useCreateProductForm } from "../hooks/useCreateProductForm";
import { useProductsCompany } from "../hooks/useProductsCompany";
import { useFileUpload } from "modules/corporate-website/shared/hooks";
import { useProductConfig } from "../hooks/useProductConfig";

interface CreateProductContainerProps {
  companySlug: string;
}

export function CreateProductContainer({
  companySlug,
}: CreateProductContainerProps) {
  const router = useRouter();
  const companyLogic = useProductsCompany(companySlug);
  const createForm = useCreateProductForm(companySlug);

  const { onUpload, onDelete } = useFileUpload({
    prefix: "productos",
    successMessage: "Imagen subida correctamente",
    deleteSuccessMessage: "Imagen eliminada correctamente",
  });

  const { sections, documentsMap } = useProductConfig(
    companySlug !== "saf" ? companySlug : undefined,
  );
  const hasActiveDocConfig = sections.some(
    (s) =>
      s.status === true &&
      (documentsMap[s.id] ?? []).some((d) => d.status === "active"),
  );

  if (!companyLogic.isValidCompanySlug) {
    return null;
  }

  const companyLabel = companyLogic.companyLabel;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100%" }}>
      <Box
        sx={{
          marginTop: 1,
          ...LIST_SECTION_STYLES.whiteCard,
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <Button
          onClick={() => router.push(`${PRODUCTS_BASE_PATH}/${companySlug}`)}
          startIcon={<ArrowLeftIcon className="w-4 h-4" strokeWidth={2.5} />}
          sx={{
            alignSelf: "flex-start",
            textTransform: "none",
            fontWeight: 600,
            fontSize: "0.875rem",
            color: "#14205B",
            px: 1,
            py: 0.5,
            minWidth: "auto",
            "&:hover": { backgroundColor: "rgba(20, 32, 91, 0.06)" },
          }}
        >
          Volver a productos
        </Button>

        <PageHeader
          contentOnly
          breadcrumbItems={[
            { label: "Inicio", href: "/intranet/" },
            {
              label: "Mantenimiento Web Coril",
              href: "/intranet/corporate-website",
            },
            {
              label: "Productos",
              href: "/intranet/corporate-website/products",
            },
            {
              label: companyLabel,
              href: `/intranet/corporate-website/products/${companySlug}`,
            },
            { label: "Crear producto" },
          ]}
          pageTitle={`Crear producto - ${companyLabel}`}
          action={{
            label: createForm.activeTab === 1 ? "Guardar cambios" : "Crear",
            onClick: createForm.onSubmit,
            loading: createForm.isLoading,
            loadingLabel: "Guardando...",
            buttonWidth: 170,
          }}
        />
      </Box>

      <Box sx={{ marginTop: 1 }}>
        <FormProvider {...createForm.methods}>
          {companySlug === "saf" && (
            <SafCreateProductForm
              activeTab={createForm.activeTab}
              setActiveTab={createForm.setActiveTab}
              onImageUpload={onUpload}
              onImageDelete={onDelete}
              productoId={createForm.createdProductId}
              companySlug={companySlug}
            />
          )}
          {companySlug === "st" && (
            <StCreateProductForm
              companyLabel={companyLabel}
              activeTab={createForm.activeTab}
              setActiveTab={createForm.setActiveTab}
              onImageUpload={onUpload}
              onImageDelete={onDelete}
              productoId={createForm.createdProductId}
              hasActiveDocConfig={hasActiveDocConfig}
            />
          )}
          {companySlug === "corfid" && (
            <CorfidCreateProductForm
              companyLabel={companyLabel}
              activeTab={createForm.activeTab}
              setActiveTab={createForm.setActiveTab}
              onImageUpload={onUpload}
              onImageDelete={onDelete}
              productoId={createForm.createdProductId}
              hasActiveDocConfig={hasActiveDocConfig}
            />
          )}
          {companySlug === "sab" && (
            <SabCreateProductForm
              companyLabel={companyLabel}
              activeTab={createForm.activeTab}
              setActiveTab={createForm.setActiveTab}
              onImageUpload={onUpload}
              onImageDelete={onDelete}
              productoId={createForm.createdProductId}
              hasActiveDocConfig={hasActiveDocConfig}
            />
          )}
        </FormProvider>
      </Box>

      <ProductCreatedSuccessModal
        open={createForm.isSuccessModalOpen}
        onClose={createForm.handleCloseSuccessModal}
        onAddDocuments={createForm.handleAddDocuments}
        hideDocumentsPrompt={companySlug === "saf" ? false : !hasActiveDocConfig}
        productName={createForm.methods.getValues("name")}
      />
    </Box>
  );
}
