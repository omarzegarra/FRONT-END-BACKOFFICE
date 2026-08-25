import type {
  ApiTeamDataInput,
  ApiTeamDirectoryItemInput,
  ApiTeamExecutiveItemInput,
} from "../types/team-api.types";
import type {
  BusinessProfileTeamSection,
  TeamMember,
} from "../interfaces/BusinessProfile";
import { getFileNameFromUrl } from "../../../services/files.service";

function toStr(value: string | null | undefined): string {
  return value != null ? String(value).trim() : "";
}

function toFileName(value: string | null | undefined): string {
  const s = toStr(value);
  return s ? getFileNameFromUrl(s) : "";
}

function mapMemberToDirectoryItem(
  member: TeamMember,
  index: number,
): ApiTeamDirectoryItemInput {
  return {
    fullName: toStr(member.name),
    position: toStr(member.position),
    photoFile: toFileName(member.photo),
    pdfFile: toFileName(member.pdfFileName) || undefined,
    sortOrder: index + 1,
    show: !!member.isVisible,
  };
}

function mapMemberToExecutiveItem(
  member: TeamMember,
  index: number,
): ApiTeamExecutiveItemInput {
  return {
    fullName: toStr(member.name),
    position: toStr(member.position),
    photoFile: toFileName(member.photo) || undefined,
    pdfFile: toFileName(member.pdfFileName) || undefined,
    sortOrder: index + 1,
    show: !!member.isVisible,
  };
}

export function mapSectionToTeamRequest(
  section: BusinessProfileTeamSection,
): ApiTeamDataInput {
  return {
    config: {
      isVisible: !!section.teamVisible,
      title: toStr(section.title),
      description: toStr(section.description),
    },
    directory: {
      isVisible: !!section.directoryVisible,
      items: (section.members ?? []).map((m, i) =>
        mapMemberToDirectoryItem(m, i),
      ),
    },
    executives: {
      isVisible: !!section.executivesVisible,
      items: (section.executives ?? []).map((m, i) =>
        mapMemberToExecutiveItem(m, i),
      ),
    },
  };
}
