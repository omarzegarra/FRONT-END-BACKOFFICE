import { Box, Collapse } from "@mui/material";
import AssociationsHeader from "../components/AssociationsHeader";
import AssociationsList from "../components/AssociationsList";
import { AssociationsSectionProps } from "../interfaces/AssociationsSectionProps";
import {
  useSectionExpansion,
  useFileUpload,
} from "../../../../../shared/hooks";

const AssociationsSectionContainer = ({
  control,
  nameConfig,
  onVisibilityChange,
}: AssociationsSectionProps) => {
  const { isExpanded, toggle } = useSectionExpansion({
    initialExpanded: false,
  });
  const { onUpload, onDelete } = useFileUpload({
    prefix: "about-us-associations",
    successMessage: "Imagen subida correctamente al servidor",
    deleteSuccessMessage: "Imagen eliminada correctamente del servidor",
  });

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <AssociationsHeader
        control={control}
        visibleName={nameConfig.visible}
        isExpanded={isExpanded}
        onToggle={toggle}
        onVisibilityChange={onVisibilityChange}
      />
      <Collapse in={isExpanded}>
        <Box className="py-6" sx={{ bgcolor: "white" }}>
          <AssociationsList
            control={control}
            name={nameConfig.associations}
            onUpload={onUpload}
            onDelete={onDelete}
          />
        </Box>
      </Collapse>
    </Box>
  );
};

export default AssociationsSectionContainer;
