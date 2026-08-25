import { Control } from "react-hook-form";

export interface PdfFileAreaPropsBase {
  label: string;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
}

export interface PdfFileAreaPropsWithControl extends PdfFileAreaPropsBase {
  name: string;
  control: Control<any>;
  value?: never;
  onChange?: never;
}

export interface PdfFileAreaPropsWithValue extends PdfFileAreaPropsBase {
  name?: never;
  control?: never;
  value: string;
  onChange: (value: string) => void;
}

export type PdfFileAreaProps =
  | PdfFileAreaPropsWithControl
  | PdfFileAreaPropsWithValue;
