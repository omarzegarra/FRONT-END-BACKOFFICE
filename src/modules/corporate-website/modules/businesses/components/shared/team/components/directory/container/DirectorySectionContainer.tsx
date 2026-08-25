"use client";

import { DirectorySection } from "../components/DirectorySection";
import { useDirectorySection } from "../../../hooks/useDirectorySection";
import type { DirectorySectionProps } from "../interfaces/DirectorySectionProps";

export const DirectorySectionContainer = (props: DirectorySectionProps) => {
  const { members, onMembersChange, onUpload, onDelete, onPdfUpload, onPdfDelete } =
    props;

  const {
    members: membersData,
    expansion,
    updateMember,
    addMember,
    removeMember,
    moveMember,
  } = useDirectorySection({ members, onMembersChange });

  return (
    <DirectorySection
      members={membersData}
      expansion={expansion}
      updateMember={updateMember}
      addMember={addMember}
      removeMember={removeMember}
      moveMember={moveMember}
      onUpload={onUpload}
      onDelete={onDelete}
      onPdfUpload={onPdfUpload}
      onPdfDelete={onPdfDelete}
    />
  );
};
