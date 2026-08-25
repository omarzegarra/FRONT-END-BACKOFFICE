import { Control } from "react-hook-form";

export interface OurCompaniesSectionProps {
  control: Control<any>;
  nameConfig: {
    visible: string;
    title: string;
    description: string;
    companies: string;
  };
  onVisibilityChange?: () => void;
}
