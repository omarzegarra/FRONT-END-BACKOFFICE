import { Control } from "react-hook-form";

export interface FeaturedNewsHeaderProps {
  visibleName: string;
  control: Control<any>;
  isExpanded: boolean;
  onToggle: () => void;
  onVisibilityChange?: () => void;
}
