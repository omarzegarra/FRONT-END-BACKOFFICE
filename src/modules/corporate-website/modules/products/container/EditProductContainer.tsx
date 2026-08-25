import { Box, Button } from "@mui/material";
import { FormProvider } from "react-hook-form";
import { useRouter } from "next/navigation";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { PageHeader } from "modules/corporate-website/shared/PageHeader";
import { LIST_SECTION_STYLES } from "modules/corporate-website/constants";
import { useEditProductForm } from "../hooks/useEditProductForm";
import { useProductsCompany } from "../hooks/useProductsCompany";
import { useFileUpload } from "modules/corporate-website/shared/hooks";
import { useProductConfig } from "../hooks/useProductConfig";
import {
  SabCreateProductForm,
  SafCreateProductForm,
  StCreateProductForm,
  CorfidCreateProductForm,
  ProductCreatedSuccessModal,
} from "../components";

const PRODUCTS_BASE_PATH = "/intranet/corporate-website/products";

interface EditProductContainerProps {
  companySlug: string;
  productId: string;
}

export function EditProductContainer({
  companySlug,
  productId,
}: EditProductContainerProps) {
  const router = useRouter();
  const companyLogic = useProductsCompany(companySlug);
  const editForm = useEditProductForm(productId, companySlug);

  const { onUpload, onDelete } = useFileUpload({
    prefix: "productos",
    successMessage: "Imagen actualizada correctamente",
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

  if (editForm.isFetching) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
        Cargando producto...
      </Box>
    );
  }

  if (!editForm.product) {
    router.replace(`${PRODUCTS_BASE_PATH}/${companySlug}`);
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
            { label: "Editar" },
          ]}
          pageTitle={`Editar producto - ${companyLabel}`}
          action={{
            label: "Guardar cambios",
            onClick: editForm.onSubmit,
            loading: editForm.isLoading,
            loadingLabel: "Guardando...",
          }}
        />
      </Box>

      <Box sx={{ marginTop: 1 }}>
        <FormProvider {...editForm.methods}>
          {companySlug === "saf" && (
            <SafCreateProductForm
              activeTab={editForm.activeTab}
              setActiveTab={editForm.setActiveTab}
              onImageUpload={onUpload}
              onImageDelete={onDelete}
              productoId={editForm.productIdNum}
              companySlug={companySlug}
            />
          )}
          {companySlug === "st" && (
            <StCreateProductForm
              companyLabel={companyLabel}
              activeTab={editForm.activeTab}
              setActiveTab={editForm.setActiveTab}
              onImageUpload={onUpload}
              onImageDelete={onDelete}
              productoId={editForm.productIdNum}
              hasActiveDocConfig={hasActiveDocConfig}
            />
          )}
          {companySlug === "corfid" && (
            <CorfidCreateProductForm
              companyLabel={companyLabel}
              activeTab={editForm.activeTab}
              setActiveTab={editForm.setActiveTab}
              onImageUpload={onUpload}
              onImageDelete={onDelete}
              productoId={editForm.productIdNum}
              hasActiveDocConfig={hasActiveDocConfig}
            />
          )}
          {companySlug === "sab" && (
            <SabCreateProductForm
              companyLabel={companyLabel}
              activeTab={editForm.activeTab}
              setActiveTab={editForm.setActiveTab}
              onImageUpload={onUpload}
              onImageDelete={onDelete}
              productoId={editForm.productIdNum}
              hasActiveDocConfig={hasActiveDocConfig}
            />
          )}
        </FormProvider>
      </Box>

    </Box>
  );
}
