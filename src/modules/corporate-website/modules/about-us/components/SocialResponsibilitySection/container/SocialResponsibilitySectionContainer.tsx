import { Box, Collapse } from "@mui/material";
import SocialResponsibilityHeader from "../components/SocialResponsibilityHeader";
import SocialResponsibilityInputs from "../components/SocialResponsibilityInputs";
import { SocialResponsibilitySectionProps } from "../interfaces/SocialResponsibilitySectionProps";
import {
  useSectionExpansion,
  useFileUpload,
} from "../../../../../shared/hooks";

const SocialResponsibilitySectionContainer = ({
  control,
  nameConfig,
  onVisibilityChange,
}: SocialResponsibilitySectionProps) => {
  const { isExpanded, toggle } = useSectionExpansion({
    initialExpanded: false,
  });
  const { onUpload, onDelete } = useFileUpload({
    prefix: "about-us-social-responsibility",
    successMessage: "Imagen subida correctamente al servidor",
    deleteSuccessMessage: "Imagen eliminada correctamente del servidor",
  });

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <SocialResponsibilityHeader
        control={control}
        visibleName={nameConfig.visible}
        isExpanded={isExpanded}
        onToggle={toggle}
        onVisibilityChange={onVisibilityChange}
      />
      <Collapse in={isExpanded}>
        <SocialResponsibilityInputs
          control={control}
          prefixName={nameConfig.prefix}
          titleName={nameConfig.title}
          paragraphName={nameConfig.paragraph}
          imageName={nameConfig.image}
          onUpload={onUpload}
          onDelete={onDelete}
        />
      </Collapse>
    </Box>
  );
};

export default SocialResponsibilitySectionContainer;
