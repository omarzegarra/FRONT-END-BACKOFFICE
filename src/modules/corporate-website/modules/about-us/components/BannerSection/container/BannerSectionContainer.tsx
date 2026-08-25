import { Box, Collapse } from "@mui/material";
import BannerHeader from "../components/BannerHeader";
import BannerInputs from "../components/BannerInputs";
import { BannerSectionProps } from "../interfaces/BannerSectionProps";
import {
  useSectionExpansion,
  useFileUpload,
} from "../../../../../shared/hooks";

const BannerSectionContainer = ({
  control,
  nameConfig,
  onVisibilityChange,
}: BannerSectionProps) => {
  const { isExpanded, toggle } = useSectionExpansion({ initialExpanded: true });
  const { onUpload, onDelete } = useFileUpload({
    prefix: "about-us-banner",
    successMessage: "Imagen subida correctamente al servidor",
    deleteSuccessMessage: "Imagen eliminada correctamente del servidor",
  });

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <BannerHeader
        control={control}
        visibleName={nameConfig.visible}
        isExpanded={isExpanded}
        onToggle={toggle}
        onVisibilityChange={onVisibilityChange}
      />
      <Collapse in={isExpanded}>
        <BannerInputs
          control={control}
          prefixName={nameConfig.prefix}
          titleName={nameConfig.title}
          descriptionName={nameConfig.description}
          imageName={nameConfig.image}
          onUpload={onUpload}
          onDelete={onDelete}
        />
      </Collapse>
    </Box>
  );
};

export default BannerSectionContainer;
