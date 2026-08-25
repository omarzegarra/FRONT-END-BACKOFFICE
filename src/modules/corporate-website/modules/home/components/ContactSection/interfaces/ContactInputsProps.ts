import { Control } from "react-hook-form";

export interface ContactInputsProps {
  control: Control<any>;
  mainImageName: string;
  buttonTextName: string;
  confirmationImageName: string;
  confirmationTitleName: string;
  confirmationDescriptionName: string;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
}
