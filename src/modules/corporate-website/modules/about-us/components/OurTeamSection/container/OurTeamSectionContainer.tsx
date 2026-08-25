import { Box, Collapse } from "@mui/material";
import OurTeamHeader from "../components/OurTeamHeader";
import OurTeamInputs from "../components/OurTeamInputs";
import { OurTeamSectionProps } from "../interfaces/OurTeamSectionProps";
import { useSectionExpansion } from "../../../../../shared/hooks";
import DirectorySectionContainer from "../../DirectorySection/container/DirectorySectionContainer";
import ExecutivesSectionContainer from "../../ExecutivesSection/container/ExecutivesSectionContainer";

const OurTeamSectionContainer = ({
  control,
  nameConfig,
  directoryNameConfig,
  executivesNameConfig,
  onVisibilityChange,
}: OurTeamSectionProps) => {
  const { isExpanded, toggle } = useSectionExpansion({
    initialExpanded: false,
  });

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <OurTeamHeader
        control={control}
        visibleName={nameConfig.visible}
        isExpanded={isExpanded}
        onToggle={toggle}
        onVisibilityChange={onVisibilityChange}
      />
      <Collapse in={isExpanded}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3, p: 3 }}>
          <OurTeamInputs
            control={control}
            titleName={nameConfig.title}
            descriptionName={nameConfig.description}
          />
          <DirectorySectionContainer
            control={control}
            nameConfig={directoryNameConfig}
            onVisibilityChange={onVisibilityChange}
          />
          <ExecutivesSectionContainer
            control={control}
            nameConfig={executivesNameConfig}
            onVisibilityChange={onVisibilityChange}
          />
        </Box>
      </Collapse>
    </Box>
  );
};

export default OurTeamSectionContainer;
