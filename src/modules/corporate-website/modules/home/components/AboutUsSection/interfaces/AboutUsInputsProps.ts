import { Control } from "react-hook-form";

export interface AboutUsInputsProps {
  control: Control<any>;
  prefixName: string;
  titleName: string;
  descriptionName: string;
  buttonTextName: string;
  buttonUrlName: string;
  imageName: string;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
}
