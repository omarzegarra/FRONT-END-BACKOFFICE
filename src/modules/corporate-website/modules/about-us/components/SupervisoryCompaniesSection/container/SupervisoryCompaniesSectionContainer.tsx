import { Box, Collapse } from "@mui/material";
import SupervisoryCompaniesHeader from "../components/SupervisoryCompaniesHeader";
import SupervisoryCompaniesList from "../components/SupervisoryCompaniesList";
import { SupervisoryCompaniesSectionProps } from "../interfaces/SupervisoryCompaniesSectionProps";
import {
  useSectionExpansion,
  useFileUpload,
} from "../../../../../shared/hooks";

const SupervisoryCompaniesSectionContainer = ({
  control,
  nameConfig,
}: SupervisoryCompaniesSectionProps) => {
  const { isExpanded, toggle } = useSectionExpansion({
    initialExpanded: false,
  });
  const { onUpload, onDelete } = useFileUpload({
    prefix: "about-us-supervisory-companies",
    successMessage: "Imagen subida correctamente al servidor",
    deleteSuccessMessage: "Imagen eliminada correctamente del servidor",
  });

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <SupervisoryCompaniesHeader isExpanded={isExpanded} onToggle={toggle} />
      <Collapse in={isExpanded}>
        <Box className="py-6" sx={{ bgcolor: "white" }}>
          <SupervisoryCompaniesList
            control={control}
            name={nameConfig.companies}
            onUpload={onUpload}
            onDelete={onDelete}
          />
        </Box>
      </Collapse>
    </Box>
  );
};

export default SupervisoryCompaniesSectionContainer;
