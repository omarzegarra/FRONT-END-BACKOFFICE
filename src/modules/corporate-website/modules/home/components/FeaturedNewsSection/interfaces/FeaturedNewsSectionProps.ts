import { Control } from "react-hook-form";

export interface FeaturedNewsSectionProps {
  control: Control<any>;
  nameConfig: {
    visible: string;
    title: string;
    buttonText: string;
    buttonUrl: string;
    news: string;
  };
  onVisibilityChange?: () => void;
}
