import { Control } from "react-hook-form";

export interface HeroHeaderProps {
  control: Control<any>;
  visibleName: string;
  isExpanded: boolean;
  onToggle: () => void;
  onVisibilityChange?: () => void;
}