import type { TeamMember } from "../../../../../../interfaces/BusinessProfile";

export interface ExecutivesSectionViewProps {
  executives: TeamMember[];
  expansion: { isExpanded: boolean; toggle: () => void };
  updateExecutive: (index: number, patch: Partial<TeamMember>) => void;
  addExecutive: () => void;
  removeExecutive: (index: number) => void;
  moveExecutive: (index: number, delta: number) => void;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
  onPdfUpload?: (file: File) => Promise<string | null>;
  onPdfDelete?: (fileUrlOrName: string) => Promise<void>;
}
