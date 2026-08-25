import { Control } from "react-hook-form";

export interface ContactSectionProps {
  control: Control<any>;
  nameConfig: {
    visible: string;
    mainImage: string;
    buttonText: string;
    confirmationImage: string;
    confirmationTitle: string;
    confirmationDescription: string;
  };
  onVisibilityChange?: () => void;
}
