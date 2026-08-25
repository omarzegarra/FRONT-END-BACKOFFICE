import { Box, Collapse } from "@mui/material";
import { FeaturedNewsSectionProps } from "../interfaces/FeaturedNewsSectionProps";
import { FeaturedNewsHeader } from "../components/FeaturedNewsHeader";
import { FeaturedNewsInputs } from "../components/FeaturedNewsInputs";
import { useSectionExpansion, useFileUpload } from "../../../../../shared/hooks";

export const FeaturedNewsSectionContainer = ({
  control,
  nameConfig,
  onVisibilityChange,
}: FeaturedNewsSectionProps) => {
  const { isExpanded, toggle } = useSectionExpansion({ initialExpanded: false });
  const { onUpload, onDelete } = useFileUpload({
    prefix: "home-featured-news",
    successMessage: "Imagen subida correctamente al servidor",
    deleteSuccessMessage: "Imagen eliminada correctamente del servidor",
  });

  return (
    <Box
      sx={{
        backgroundColor: "white",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.1)",
      }}
    >
      <FeaturedNewsHeader
        control={control}
        visibleName={nameConfig.visible}
        isExpanded={isExpanded}
        onToggle={toggle}
        onVisibilityChange={onVisibilityChange}
      />
      <Collapse in={isExpanded}>
        <Box sx={{ py: "24px" }}>
          <FeaturedNewsInputs
            control={control}
            titleName={nameConfig.title}
            buttonTextName={nameConfig.buttonText}
            buttonUrlName={nameConfig.buttonUrl}
            newsName={nameConfig.news}
            onUpload={onUpload}
            onDelete={onDelete}
          />
        </Box>
      </Collapse>
    </Box>
  );
};
