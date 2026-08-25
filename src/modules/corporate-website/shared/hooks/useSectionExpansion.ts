import { useState } from "react";

interface UseSectionExpansionProps {
  initialExpanded?: boolean;
}

export const useSectionExpansion = ({ initialExpanded = false }: UseSectionExpansionProps = {}) => {
  const [isExpanded, setIsExpanded] = useState(initialExpanded);

  const toggle = () => setIsExpanded((prev) => !prev);
  const expand = () => setIsExpanded(true);
  const collapse = () => setIsExpanded(false);

  return {
    isExpanded,
    toggle,
    expand,
    collapse,
  };
};
