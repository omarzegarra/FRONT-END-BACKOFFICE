import { Control } from "react-hook-form";

export interface ContactHeaderProps {
  control: Control<any>;
  visibleName: string;
  isExpanded: boolean;
  onToggle: () => void;
  onVisibilityChange?: () => void;
}
