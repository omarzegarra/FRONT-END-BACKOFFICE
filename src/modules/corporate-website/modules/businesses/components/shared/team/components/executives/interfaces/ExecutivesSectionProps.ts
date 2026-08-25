import { TeamMember } from "modules/corporate-website/modules/businesses/interfaces/BusinessProfile";

export interface ExecutivesSectionProps {
  executives: TeamMember[];
  onExecutivesChange: (executives: TeamMember[]) => void;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
  onPdfUpload?: (file: File) => Promise<string | null>;
  onPdfDelete?: (fileUrlOrName: string) => Promise<void>;
}
