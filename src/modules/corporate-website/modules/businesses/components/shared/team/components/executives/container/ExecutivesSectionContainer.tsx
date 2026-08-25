"use client";

import { ExecutivesSection } from "../components/ExecutivesSection";
import { useExecutivesSection } from "../../../hooks/useExecutivesSection";
import type { ExecutivesSectionProps } from "../interfaces/ExecutivesSectionProps";

export const ExecutivesSectionContainer = (props: ExecutivesSectionProps) => {
  const {
    executives,
    onExecutivesChange,
    onUpload,
    onDelete,
    onPdfUpload,
    onPdfDelete,
  } = props;

  const {
    executives: executivesData,
    expansion,
    updateExecutive,
    addExecutive,
    removeExecutive,
    moveExecutive,
  } = useExecutivesSection({ executives, onExecutivesChange });

  return (
    <ExecutivesSection
      executives={executivesData}
      expansion={expansion}
      updateExecutive={updateExecutive}
      addExecutive={addExecutive}
      removeExecutive={removeExecutive}
      moveExecutive={moveExecutive}
      onUpload={onUpload}
      onDelete={onDelete}
      onPdfUpload={onPdfUpload}
      onPdfDelete={onPdfDelete}
    />
  );
};
