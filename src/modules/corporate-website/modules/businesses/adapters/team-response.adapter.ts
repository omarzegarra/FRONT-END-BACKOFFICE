import type {
  ApiTeamData,
  ApiTeamDirectoryItem,
  ApiTeamExecutiveItem,
} from "../types/team-api.types";
import type {
  BusinessProfileTeamSection,
  TeamMember,
} from "../interfaces/BusinessProfile";
import { getFileUrl } from "../../../services/files.service";

function toStr(value: string | null | undefined): string {
  return value != null ? String(value).trim() : "";
}

function toDisplayUrl(fileNameOrUrl: string | null | undefined): string | null {
  const s = toStr(fileNameOrUrl);
  return s ? getFileUrl(s) : null;
}

function mapDirectoryItemToMember(item: ApiTeamDirectoryItem): TeamMember {
  return {
    isVisible: item.show ?? true,
    name: toStr(item.fullName),
    position: toStr(item.position),
    photo: item.photoFile ? toDisplayUrl(item.photoFile) : null,
    pdfFileName: item.pdfFile ? getFileUrl(item.pdfFile) : "",
  };
}

function mapExecutiveItemToMember(item: ApiTeamExecutiveItem): TeamMember {
  return {
    isVisible: item.show ?? true,
    name: toStr(item.fullName),
    position: toStr(item.position),
    photo: item.photoFile ? toDisplayUrl(item.photoFile) : null,
    pdfFileName: item.pdfFile ? getFileUrl(item.pdfFile) : "",
  };
}

export function mapTeamResponseToSection(
  data: ApiTeamData | null | undefined,
): BusinessProfileTeamSection {
  if (!data?.config) {
    return {
      teamVisible: true,
      title: "",
      description: "",
      directoryVisible: true,
      executivesVisible: true,
      members: [],
      executives: [],
    };
  }

  const directoryRaw = data.directory?.items || [];
  const executivesRaw = data.executives?.items || [];

  const directory = (Array.isArray(directoryRaw) ? directoryRaw : []).slice();
  directory.sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));

  const executives = (Array.isArray(executivesRaw) ? executivesRaw : []).slice();
  executives.sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));

  return {
    teamVisible: !!data.config.isVisible,
    title: toStr(data.config.title),
    description: toStr(data.config.description),
    directoryVisible: !!data.directory?.isVisible,
    executivesVisible: !!data.executives?.isVisible,
    members: directory.map(mapDirectoryItemToMember),
    executives: executives.map(mapExecutiveItemToMember),
  };
}
