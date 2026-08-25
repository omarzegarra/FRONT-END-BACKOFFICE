import { Box, Collapse } from "@mui/material";
import { HeroHeader } from "../components/HeroHeader";
import { HeroInputs } from "../components/HeroInputs";
import {
  useSectionExpansion,
  useFileUpload,
} from "../../../../../shared/hooks";
import { HeroSectionProps } from "../interfaces/HeroSectionProps";

export const HeroSectionContainer = ({
  control,
  nameConfig,
  onVisibilityChange,
}: HeroSectionProps) => {
  const { isExpanded, toggle } = useSectionExpansion({ initialExpanded: true });
  const { onUpload: onUploadImage, onDelete: onDeleteImage } = useFileUpload({
    prefix: "home-hero",
    successMessage: "Imagen subida correctamente al servidor",
    deleteSuccessMessage: "Imagen eliminada correctamente del servidor",
  });
  const { onUpload: onUploadVideo, onDelete: onDeleteVideo } = useFileUpload({
    prefix: "home-hero",
    kind: "video",
    successMessage: "Video subido correctamente al servidor",
    deleteSuccessMessage: "Video eliminado correctamente del servidor",
  });

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <HeroHeader
        control={control}
        visibleName={nameConfig.visible}
        isExpanded={isExpanded}
        onToggle={toggle}
        onVisibilityChange={onVisibilityChange}
      />

      <Collapse in={isExpanded}>
        <Box className="py-6 flex flex-col gap-6">
          <HeroInputs
            control={control}
            titleName={nameConfig.title}
            descriptionName={nameConfig.description}
            imageName={nameConfig.image}
            showVideoName={nameConfig.showVideo}
            videoUrlName={nameConfig.videoUrl}
            onUploadImage={onUploadImage}
            onDeleteImage={onDeleteImage}
            onUploadVideo={onUploadVideo}
            onDeleteVideo={onDeleteVideo}
          />
        </Box>
      </Collapse>
    </Box>
  );
};
