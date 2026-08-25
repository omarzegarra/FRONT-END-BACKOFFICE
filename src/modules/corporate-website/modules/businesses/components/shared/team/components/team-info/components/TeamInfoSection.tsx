"use client";

import { Box, Collapse, Typography, TextField } from "@mui/material";
import { useSectionExpansion } from "modules/corporate-website/shared/hooks";
import { SectionHeader } from "../../../../SectionHeader/SectionHeader";
import type { TeamInfoSectionProps } from "../interfaces/TeamInfoSectionProps";

const LABEL_CLASS = "text-sm font-medium text-gray-700 mb-1.5 ml-1";
const INPUT_SX = { "& .MuiOutlinedInput-root": { borderRadius: "12px" } };

export const TeamInfoSection = ({
  teamVisible,
  title,
  description,
  onTeamVisibleChange,
  onTitleChange,
  onDescriptionChange,
}: TeamInfoSectionProps) => {
  const expansion = useSectionExpansion({ initialExpanded: true });

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <SectionHeader
        title="Configuración general"
        visible={teamVisible}
        onVisibleChange={onTeamVisibleChange}
        isExpanded={expansion.isExpanded}
        onToggle={expansion.toggle}
      />
      <Collapse in={expansion.isExpanded}>
        <Box sx={{ py: 3, display: "flex", flexDirection: "column", gap: 3 }}>
          <Box>
            <Typography className={LABEL_CLASS}>Título</Typography>
            <TextField
              placeholder="Título"
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              fullWidth
              variant="outlined"
              sx={INPUT_SX}
            />
          </Box>
          <Box>
            <Typography className={LABEL_CLASS}>Descripción</Typography>
            <TextField
              placeholder="Descripción"
              value={description}
              onChange={(e) => onDescriptionChange(e.target.value)}
              fullWidth
              variant="outlined"
              multiline
              rows={3}
              sx={INPUT_SX}
            />
          </Box>
        </Box>
      </Collapse>
    </Box>
  );
};
