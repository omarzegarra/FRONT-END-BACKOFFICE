"use client";

import { useCallback } from "react";
import { useSectionExpansion } from "modules/corporate-website/shared/hooks";
import type { TeamMember } from "../../../../interfaces/BusinessProfile";

const defaultMember: TeamMember = {
  isVisible: false,
  name: "",
  position: "",
  photo: null,
  pdfFileName: "",
};

interface UseDirectorySectionParams {
  members: TeamMember[];
  onMembersChange: (members: TeamMember[]) => void;
}

export function useDirectorySection({
  members,
  onMembersChange,
}: UseDirectorySectionParams) {
  const expansion = useSectionExpansion({ initialExpanded: true });

  const updateMember = useCallback(
    (index: number, patch: Partial<TeamMember>) => {
      const next = members.map((m, i) => (i === index ? { ...m, ...patch } : m));
      onMembersChange(next);
    },
    [members, onMembersChange],
  );

  const addMember = useCallback(() => {
    onMembersChange([...members, { ...defaultMember }]);
  }, [members, onMembersChange]);

  const removeMember = useCallback(
    (index: number) => {
      onMembersChange(members.filter((_, i) => i !== index));
    },
    [members, onMembersChange],
  );

  const moveMember = useCallback(
    (index: number, delta: number) => {
      const next = [...members];
      const target = index + delta;
      if (target < 0 || target >= next.length) return;
      [next[index], next[target]] = [next[target], next[index]];
      onMembersChange(next);
    },
    [members, onMembersChange],
  );

  return {
    members,
    expansion,
    updateMember,
    addMember,
    removeMember,
    moveMember,
  };
}
