import { Box, Collapse } from "@mui/material";
import DirectoryHeader from "../components/DirectoryHeader";
import DirectoryMembers from "../components/DirectoryMembers";
import { DirectorySectionProps } from "../interfaces/DirectorySectionProps";
import {
  useSectionExpansion,
  useFileUpload,
} from "../../../../../shared/hooks";

const DirectorySectionContainer = ({
  control,
  nameConfig,
}: DirectorySectionProps) => {
  const { isExpanded, toggle } = useSectionExpansion({
    initialExpanded: false,
  });

  const { onUpload, onDelete } = useFileUpload({
    prefix: "about-us-directory-photo",
    successMessage: "Imagen subida correctamente al servidor",
    deleteSuccessMessage: "Imagen eliminada correctamente del servidor",
  });

  const { onUpload: onPdfUpload, onDelete: onPdfDelete } = useFileUpload({
    prefix: "about-us-directory-pdf",
    successMessage: "Archivo PDF subido correctamente al servidor",
    deleteSuccessMessage: "Archivo PDF eliminado correctamente del servidor",
  });

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <DirectoryHeader isExpanded={isExpanded} onToggle={toggle} />
      <Collapse in={isExpanded}>
        <Box className="py-6" sx={{ bgcolor: "white" }}>
          <DirectoryMembers
            control={control}
            name={nameConfig.members}
            onUpload={onUpload}
            onDelete={onDelete}
            onPdfUpload={onPdfUpload}
            onPdfDelete={onPdfDelete}
          />
        </Box>
      </Collapse>
    </Box>
  );
};

export default DirectorySectionContainer;
