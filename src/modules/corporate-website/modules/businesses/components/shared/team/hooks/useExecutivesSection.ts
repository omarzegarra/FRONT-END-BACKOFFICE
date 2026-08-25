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

interface UseExecutivesSectionParams {
  executives: TeamMember[];
  onExecutivesChange: (executives: TeamMember[]) => void;
}

export function useExecutivesSection({
  executives,
  onExecutivesChange,
}: UseExecutivesSectionParams) {
  const expansion = useSectionExpansion({ initialExpanded: false });

  const updateExecutive = useCallback(
    (index: number, patch: Partial<TeamMember>) => {
      const next = executives.map((m, i) =>
        i === index ? { ...m, ...patch } : m,
      );
      onExecutivesChange(next);
    },
    [executives, onExecutivesChange],
  );

  const addExecutive = useCallback(() => {
    onExecutivesChange([...executives, { ...defaultMember }]);
  }, [executives, onExecutivesChange]);

  const removeExecutive = useCallback(
    (index: number) => {
      onExecutivesChange(executives.filter((_, i) => i !== index));
    },
    [executives, onExecutivesChange],
  );

  const moveExecutive = useCallback(
    (index: number, delta: number) => {
      const next = [...executives];
      const target = index + delta;
      if (target < 0 || target >= next.length) return;
      [next[index], next[target]] = [next[target], next[index]];
      onExecutivesChange(next);
    },
    [executives, onExecutivesChange],
  );

  return {
    executives,
    expansion,
    updateExecutive,
    addExecutive,
    removeExecutive,
    moveExecutive,
  };
}
