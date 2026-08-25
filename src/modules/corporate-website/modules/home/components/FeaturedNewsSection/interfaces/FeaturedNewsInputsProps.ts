import { Control } from "react-hook-form";

export interface FeaturedNewsInputsProps {
  control: Control<any>;
  titleName: string;
  buttonTextName: string;
  buttonUrlName: string;
  newsName: string;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
}
