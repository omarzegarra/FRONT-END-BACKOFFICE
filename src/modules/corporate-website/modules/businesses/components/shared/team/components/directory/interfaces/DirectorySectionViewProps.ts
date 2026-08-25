import type { TeamMember } from "../../../../../../interfaces/BusinessProfile";

export interface DirectorySectionViewProps {
  members: TeamMember[];
  expansion: { isExpanded: boolean; toggle: () => void };
  updateMember: (index: number, patch: Partial<TeamMember>) => void;
  addMember: () => void;
  removeMember: (index: number) => void;
  moveMember: (index: number, delta: number) => void;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
  onPdfUpload?: (file: File) => Promise<string | null>;
  onPdfDelete?: (fileUrlOrName: string) => Promise<void>;
}
