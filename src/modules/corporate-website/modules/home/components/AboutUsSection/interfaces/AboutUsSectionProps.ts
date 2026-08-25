import { Control } from "react-hook-form";

export interface AboutUsSectionProps {
  control: Control<any>;
  nameConfig: {
    visible: string;
    prefix: string;
    title: string;
    description: string;
    buttonText: string;
    buttonUrl: string;
    image: string;
    stats: string;
  };
  onVisibilityChange?: () => void;
}
