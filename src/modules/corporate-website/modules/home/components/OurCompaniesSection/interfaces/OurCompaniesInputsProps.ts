import { Control } from "react-hook-form";

export interface OurCompaniesInputsProps {
  control: Control<any>;
  titleName: string;
  descriptionName: string;
  companiesName: string;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
}
