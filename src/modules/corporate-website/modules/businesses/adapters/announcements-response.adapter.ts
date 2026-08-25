import type { ApiComunicadoItem } from "../types/announcements-api.types";
import type { AnnouncementItem } from "../interfaces/BusinessProfile";

function toStr(value: string | null | undefined): string {
  return value != null ? String(value).trim() : "";
}

function timestampToDateString(ts: number | null | undefined): string {
  if (ts == null || !Number.isFinite(ts)) return "";
  const d = new Date(Number(ts) * 1000);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function timestampToTimeString(ts: number | null | undefined): string {
  if (ts == null || !Number.isFinite(ts)) return "";
  const d = new Date(Number(ts) * 1000);
  const h = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  return `${h}:${min}`;
}

function mapApiItemToUi(item: ApiComunicadoItem): AnnouncementItem {
  return {
    statusActive: item.isEnabled ?? true,
    title: toStr(item.title),
    description: toStr(item.description),
    publishNow: item.publishMode === "NOW",
    publishFromDate: timestampToDateString(item.publishStartAt),
    publishFromTime: timestampToTimeString(item.publishStartAt),
    showUntilDate: timestampToDateString(item.publishEndAt),
    showUntilTime: timestampToTimeString(item.publishEndAt),
    logoUrl: item.logoUrl ? toStr(item.logoUrl) : null,
    comunicadoId: item.comunicadoId,
  };
}

export function mapAnnouncementsResponseToSection(
  data: { items?: ApiComunicadoItem[] } | null | undefined,
): { items: AnnouncementItem[] } {
  const items = (data?.items ?? []).map(mapApiItemToUi);
  return { items };
}
