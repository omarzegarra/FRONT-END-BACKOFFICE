export interface SupervisoryCompaniesListProps {
  control: any;
  name: string;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
}
