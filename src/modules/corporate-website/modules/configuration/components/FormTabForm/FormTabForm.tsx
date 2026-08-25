"use client";

import { Box } from "@mui/material";
import { FormProvider } from "react-hook-form";
import { useFileUpload } from "modules/corporate-website/shared/hooks";
import { ContactFormSectionContainer } from "./sections/ContactFormSection";
import { WorkFormSectionContainer } from "./sections/WorkFormSection";
import { CorilFormSectionContainer } from "./sections/CorilFormSection";
import type { ConfigurationSectionFormValues } from "../../interfaces/ConfigurationForm";
import type { UseFormReturn } from "react-hook-form";

const CONTACT_FORM_NAME_CONFIG = {
  visible: "contactFormVisible",
  company: "contactCompany",
  title: "contactTitle",
  phone: "contactPhone",
  whatsapp: "contactWhatsapp",
  address: "contactAddress",
  buttonText: "contactButtonText",
  confirmTitle: "contactConfirmTitle",
  confirmText: "contactConfirmText",
  emails: "contactEmails",
} as const;

const WORK_FORM_NAME_CONFIG = {
  visible: "workFormVisible",
  title: "workTitle",
  description: "workDescription",
  buttonText: "workButtonText",
  buttonUrl: "workButtonUrl",
  image: "workImage",
  email1: "workEmail1",
  email2: "workEmail2",
} as const;

const CORIL_FORM_NAME_CONFIG = {
  visible: "corilFormVisible",
  logoVisible: "corilLogoVisible",
  logoUrl: "corilLogoUrl",
} as const;

interface FormTabFormProps {
  methods: UseFormReturn<ConfigurationSectionFormValues>;
  onQuickSave?: () => void;
}

export function FormTabForm({ methods, onQuickSave }: FormTabFormProps) {

  const { onUpload: onWorkImageUpload, onDelete: onWorkImageDelete } =
    useFileUpload({
      prefix: "forms-settings-work-image",
      successMessage: "Imagen subida correctamente al servidor",
      deleteSuccessMessage: "Imagen eliminada correctamente del servidor",
    });

    const { onUpload: onCorilLogoUpload, onDelete: onCorilLogoDelete } =
    useFileUpload({
      prefix: "forms-setting-grupo-coril-logo",
      successMessage: "Logo subido correctamente al servidor",
      deleteSuccessMessage: "Logo eliminado correctamente del servidor",
    });

  return (
    <FormProvider {...methods}>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <ContactFormSectionContainer
          control={methods.control}
          nameConfig={CONTACT_FORM_NAME_CONFIG}
          onVisibilityChange={onQuickSave}
        />
        <WorkFormSectionContainer
          control={methods.control}
          nameConfig={WORK_FORM_NAME_CONFIG}
          onUpload={onWorkImageUpload}
          onDelete={onWorkImageDelete}
          onVisibilityChange={onQuickSave}
        />
        <CorilFormSectionContainer
          control={methods.control}
          nameConfig={CORIL_FORM_NAME_CONFIG}
          onUpload={onCorilLogoUpload}
          onDelete={onCorilLogoDelete}
          onVisibilityChange={onQuickSave}
        />
      </Box>
    </FormProvider>
  );
}
