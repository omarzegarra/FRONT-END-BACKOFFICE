import { AnnouncementItem } from "modules/corporate-website/modules/businesses/interfaces/BusinessProfile";

export interface AnnouncementFormProps {
  data: AnnouncementItem;
  onChange: (patch: Partial<AnnouncementItem>) => void;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
}
