import { Control } from "react-hook-form";
import { ReactNode } from "react";

export interface ImageAreaPropsBase {
  label?: string;
  emptyTitle?: string;
  emptySubtitle?: string;
  emptyIcon?: ReactNode;
  uploadButtonLabel?: string;
  width?: number | string;
  height?: number | string;
  objectFit?: "contain" | "cover";
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
}

export interface ImageAreaPropsWithControl extends ImageAreaPropsBase {
  name: string;
  control: Control<any>;
  value?: never;
  onChange?: never;
}

export interface ImageAreaPropsWithValue extends ImageAreaPropsBase {
  name?: never;
  control?: never;
  value: string | null;
  onChange: (value: string | null) => void;
}

export type ImageAreaProps =
  | ImageAreaPropsWithControl
  | ImageAreaPropsWithValue;
