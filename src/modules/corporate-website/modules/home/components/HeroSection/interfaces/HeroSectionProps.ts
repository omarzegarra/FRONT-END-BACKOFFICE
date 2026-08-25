import { Control } from "react-hook-form";

export interface HeroSectionProps {
  control: Control<any>;
  nameConfig: {
    title: string;
    description: string;
    visible: string;
    image: string;
    showVideo: string;
    videoUrl: string;
  };
  onVisibilityChange?: () => void;
}