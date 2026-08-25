import { Box, Collapse } from "@mui/material";
import ExecutivesHeader from "../components/ExecutivesHeader";
import ExecutivesMembers from "../components/ExecutivesMembers";
import { ExecutivesSectionProps } from "../interfaces/ExecutivesSectionProps";
import {
  useSectionExpansion,
  useFileUpload,
} from "../../../../../shared/hooks";

const ExecutivesSectionContainer = ({
  control,
  nameConfig,
}: ExecutivesSectionProps) => {
  const { isExpanded, toggle } = useSectionExpansion({
    initialExpanded: false,
  });

  const { onUpload, onDelete } = useFileUpload({
    prefix: "about-us-executives-photo",
    successMessage: "Imagen subida correctamente al servidor",
    deleteSuccessMessage: "Imagen eliminada correctamente del servidor",
  });

  const { onUpload: onPdfUpload, onDelete: onPdfDelete } = useFileUpload({
    prefix: "about-us-executives-pdf",
    successMessage: "Archivo PDF subido correctamente al servidor",
    deleteSuccessMessage: "Archivo PDF eliminado correctamente del servidor",
  });

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <ExecutivesHeader isExpanded={isExpanded} onToggle={toggle} />
      <Collapse in={isExpanded}>
        <Box className="py-6" sx={{ bgcolor: "white" }}>
          <ExecutivesMembers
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

export default ExecutivesSectionContainer;
