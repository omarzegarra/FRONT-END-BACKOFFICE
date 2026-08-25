export interface SocialResponsibilityInputsProps {
  control: any;
  prefixName: string;
  titleName: string;
  paragraphName: string;
  imageName: string;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
}
