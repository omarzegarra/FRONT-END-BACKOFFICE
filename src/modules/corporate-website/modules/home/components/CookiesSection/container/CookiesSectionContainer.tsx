import { Box, Collapse } from "@mui/material";
import { CookiesHeader } from "../components/CookiesHeader";
import { CookiesInputs } from "../components/CookiesInputs";
import { CookiesSectionProps } from "../interfaces/CookiesSectionProps";
import { useSectionExpansion } from "../../../../../shared/hooks";

export const CookiesSectionContainer = ({
  control,
  nameConfig,
}: CookiesSectionProps) => {
  const { isExpanded, toggle } = useSectionExpansion({
    initialExpanded: false,
  });

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <CookiesHeader isExpanded={isExpanded} onToggle={toggle} />
      <Collapse in={isExpanded}>
        <Box className="py-6">
          <CookiesInputs control={control} nameConfig={nameConfig} />
        </Box>
      </Collapse>
    </Box>
  );
};
