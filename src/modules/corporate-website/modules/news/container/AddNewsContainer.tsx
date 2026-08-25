"use client";

import { Box } from "@mui/material";
import { FormProvider } from "react-hook-form";
import { useFileUpload } from "modules/corporate-website/shared/hooks";
import { AddNewsForm } from "../components/AddNewsForm";
import { PageHeader } from "modules/corporate-website/shared/PageHeader";
import { useRouter } from "next/navigation";
import type { UseFormReturn } from "react-hook-form";
import type { AddNewsFormValues } from "../interfaces/AddNewsForm";

interface AddNewsContainerProps {
  methods: UseFormReturn<AddNewsFormValues>;
  onSubmit: () => void;
  isLoading: boolean;
  isEditMode?: boolean;
}

export function AddNewsContainer({
  methods,
  onSubmit,
  isLoading,
  isEditMode = false,
}: AddNewsContainerProps) {
  const router = useRouter();
  const { onUpload, onDelete } = useFileUpload({
    prefix: "noticias",
    successMessage: "Imagen subida correctamente",
    deleteSuccessMessage: "Imagen eliminada correctamente",
  });

  return (
    <Box
      sx={{
        marginTop: 2,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        width: "100%",
        maxWidth: "100%",
        boxSizing: "border-box",
      }}
    >
      <FormProvider {...methods}>
        <AddNewsForm
          onSave={onSubmit}
          isSaving={isLoading}
          isEditMode={isEditMode}
          onImageUpload={onUpload}
          onImageDelete={onDelete}
        />
      </FormProvider>
    </Box>
  );
}
