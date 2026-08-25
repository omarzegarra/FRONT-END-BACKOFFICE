import { Box, Collapse } from "@mui/material";
import { AboutUsSectionProps } from "../interfaces/AboutUsSectionProps";
import { AboutUsHeader } from "../components/AboutUsHeader";
import { AboutUsInputs } from "../components/AboutUsInputs";
import { AboutUsStats } from "../components/AboutUsStats";
import {
  useSectionExpansion,
  useFileUpload,
} from "../../../../../shared/hooks";

export const AboutUsSectionContainer = ({
  control,
  nameConfig,
  onVisibilityChange,
}: AboutUsSectionProps) => {
  const { isExpanded, toggle } = useSectionExpansion({
    initialExpanded: false,
  });
  const { onUpload, onDelete } = useFileUpload({
    prefix: "home-about-us",
    successMessage: "Imagen subida correctamente al servidor",
    deleteSuccessMessage: "Imagen eliminada correctamente del servidor",
  });

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <AboutUsHeader
        control={control}
        visibleName={nameConfig.visible}
        isExpanded={isExpanded}
        onToggle={toggle}
        onVisibilityChange={onVisibilityChange}
      />
      <Collapse in={isExpanded}>
        <Box className="py-6 flex flex-col gap-6">
          <AboutUsInputs
            control={control}
            prefixName={nameConfig.prefix}
            titleName={nameConfig.title}
            descriptionName={nameConfig.description}
            buttonTextName={nameConfig.buttonText}
            buttonUrlName={nameConfig.buttonUrl}
            imageName={nameConfig.image}
            onUpload={onUpload}
            onDelete={onDelete}
          />
          <AboutUsStats control={control} statsName={nameConfig.stats} />
        </Box>
      </Collapse>
    </Box>
  );
};
