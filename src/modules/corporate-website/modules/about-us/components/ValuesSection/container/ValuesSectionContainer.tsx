import { Box, Collapse } from "@mui/material";
import ValuesHeader from "../components/ValuesHeader";
import ValuesInputs from "../components/ValuesInputs";
import ValuesCards from "../components/ValuesCards";
import { ValuesSectionProps } from "../interfaces/ValuesSectionProps";
import {
  useSectionExpansion,
  useFileUpload,
} from "../../../../../shared/hooks";

const ValuesSectionContainer = ({
  control,
  nameConfig,
  onVisibilityChange,
}: ValuesSectionProps) => {
  const { isExpanded, toggle } = useSectionExpansion({
    initialExpanded: false,
  });
  const { onUpload, onDelete } = useFileUpload({
    prefix: "about-us-values",
    successMessage: "Imagen subida correctamente al servidor",
    deleteSuccessMessage: "Imagen eliminada correctamente del servidor",
  });

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <ValuesHeader
        control={control}
        visibleName={nameConfig.visible}
        isExpanded={isExpanded}
        onToggle={toggle}
        onVisibilityChange={onVisibilityChange}
      />
      <Collapse in={isExpanded}>
        <Box className="py-6 flex flex-col gap-6">
          <ValuesInputs
            control={control}
            titleName={nameConfig.title}
            descriptionName={nameConfig.description}
          />

          <ValuesCards
            control={control}
            name={nameConfig.values}
            onUpload={onUpload}
            onDelete={onDelete}
          />
        </Box>
      </Collapse>
    </Box>
  );
};

export default ValuesSectionContainer;
