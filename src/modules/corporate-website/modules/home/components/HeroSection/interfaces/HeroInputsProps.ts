import { Control } from "react-hook-form";

export interface HeroInputsProps {
  control: Control<any>;
  titleName: string;
  descriptionName: string;
  imageName: string;
  showVideoName: string;
  videoUrlName: string;
  onUploadImage?: (file: File) => Promise<string | null>;
  onDeleteImage?: (fileUrlOrName: string) => Promise<void>;
  onUploadVideo?: (file: File) => Promise<string | null>;
  onDeleteVideo?: (fileUrlOrName: string) => Promise<void>;
}
