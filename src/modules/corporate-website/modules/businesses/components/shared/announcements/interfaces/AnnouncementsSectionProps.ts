import type {
  BusinessProfileAnnouncementSection,
  AnnouncementItem,
} from "../../../../interfaces/BusinessProfile";

export interface AnnouncementsSectionProps {
  data: BusinessProfileAnnouncementSection | null;
  onChange: (patch: Partial<BusinessProfileAnnouncementSection>) => void;
  companyId?: number;
}
