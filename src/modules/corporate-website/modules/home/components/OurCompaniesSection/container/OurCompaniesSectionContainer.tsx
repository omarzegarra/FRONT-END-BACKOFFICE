import { Box, Collapse } from "@mui/material";
import { OurCompaniesSectionProps } from "../interfaces/OurCompaniesSectionProps";
import { OurCompaniesHeader } from "../components/OurCompaniesHeader";
import { OurCompaniesInputs } from "../components/OurCompaniesInputs";
import {
  useSectionExpansion,
  useFileUpload,
} from "../../../../../shared/hooks";

export const OurCompaniesSectionContainer = ({
  control,
  nameConfig,
  onVisibilityChange,
}: OurCompaniesSectionProps) => {
  const { isExpanded, toggle } = useSectionExpansion({
    initialExpanded: false,
  });
  const { onUpload, onDelete } = useFileUpload({
    prefix: "home-our-companies",
    successMessage: "Imagen subida correctamente al servidor",
    deleteSuccessMessage: "Imagen eliminada correctamente del servidor",
  });

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <OurCompaniesHeader
        control={control}
        visibleName={nameConfig.visible}
        isExpanded={isExpanded}
        onToggle={toggle}
        onVisibilityChange={onVisibilityChange}
      />
      <Collapse in={isExpanded}>
        <Box className="py-6">
          <OurCompaniesInputs
            control={control}
            titleName={nameConfig.title}
            descriptionName={nameConfig.description}
            companiesName={nameConfig.companies}
            onUpload={onUpload}
            onDelete={onDelete}
          />
        </Box>
      </Collapse>
    </Box>
  );
};
