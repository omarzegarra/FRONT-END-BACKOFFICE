export interface BannerInputsProps {
  control: any;
  prefixName: string;
  titleName: string;
  descriptionName: string;
  imageName: string;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
}
