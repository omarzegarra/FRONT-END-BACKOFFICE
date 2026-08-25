import { Box, Collapse } from "@mui/material";
import { ContactSectionProps } from "../interfaces/ContactSectionProps";
import { ContactHeader } from "../components/ContactHeader";
import { ContactInputs } from "../components/ContactInputs";
import {
  useSectionExpansion,
  useFileUpload,
} from "../../../../../shared/hooks";

export const ContactSectionContainer = ({
  control,
  nameConfig,
  onVisibilityChange,
}: ContactSectionProps) => {
  const { isExpanded, toggle } = useSectionExpansion({
    initialExpanded: false,
  });
  const { onUpload, onDelete } = useFileUpload({
    prefix: "home-contact",
    successMessage: "Imagen subida correctamente al servidor",
    deleteSuccessMessage: "Imagen eliminada correctamente del servidor",
  });

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <ContactHeader
        control={control}
        visibleName={nameConfig.visible}
        isExpanded={isExpanded}
        onToggle={toggle}
        onVisibilityChange={onVisibilityChange}
      />
      <Collapse in={isExpanded}>
        <Box className="py-6">
          <ContactInputs
            control={control}
            mainImageName={nameConfig.mainImage}
            buttonTextName={nameConfig.buttonText}
            confirmationImageName={nameConfig.confirmationImage}
            confirmationTitleName={nameConfig.confirmationTitle}
            confirmationDescriptionName={nameConfig.confirmationDescription}
            onUpload={onUpload}
            onDelete={onDelete}
          />
        </Box>
      </Collapse>
    </Box>
  );
};
