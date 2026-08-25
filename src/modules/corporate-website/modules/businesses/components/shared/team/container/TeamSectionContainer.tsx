"use client";

import { Box } from "@mui/material";
import { TeamInfoSectionContainer } from "../components/team-info";
import { DirectorySectionContainer } from "../components/directory";
import { ExecutivesSectionContainer } from "../components/executives";
import { useTeamFileUploads } from "../../../../hooks/useTeamFileUploads";
import type { TeamSectionProps } from "../interfaces/TeamSectionProps";

export const TeamSectionContainer = ({
  data,
  onChange,
  companyId = 0,
}: TeamSectionProps) => {
  const { onUpload, onDelete, onPdfUpload, onPdfDelete } =
    useTeamFileUploads(companyId);

  if (!data) return null;

  return (
    <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 3 }}>
      <TeamInfoSectionContainer
        teamVisible={data.teamVisible}
        title={data.title}
        description={data.description}
        onTeamVisibleChange={(v) => onChange({ teamVisible: v })}
        onTitleChange={(title) => onChange({ title })}
        onDescriptionChange={(description) => onChange({ description })}
      />
      <DirectorySectionContainer
        members={data.members}
        onMembersChange={(members) => onChange({ members })}
        onUpload={onUpload}
        onDelete={onDelete}
        onPdfUpload={onPdfUpload}
        onPdfDelete={onPdfDelete}
      />
      <ExecutivesSectionContainer
        executives={data.executives}
        onExecutivesChange={(executives) => onChange({ executives })}
        onUpload={onUpload}
        onDelete={onDelete}
        onPdfUpload={onPdfUpload}
        onPdfDelete={onPdfDelete}
      />
    </Box>
  );
};
