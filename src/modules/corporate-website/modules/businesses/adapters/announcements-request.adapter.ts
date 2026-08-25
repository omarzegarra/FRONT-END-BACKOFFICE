import type { ApiComunicadoUpsertItem } from "../types/announcements-api.types";
import type { AnnouncementItem } from "../interfaces/BusinessProfile";

function toStr(value: string | null | undefined): string {
  return value != null ? String(value).trim() : "";
}

function dateTimeToIso(dateStr: string, timeStr: string): string | null {
  const d = toStr(dateStr);
  const t = toStr(timeStr);
  if (!d) return null;
  const [y, m, day] = d.split("-").map(Number);
  const [hours = 0, minutes = 0] = t ? t.split(":").map(Number) : [0, 0];
  if (!Number.isFinite(y) || !Number.isFinite(m) || !Number.isFinite(day))
    return null;
  const date = new Date(y, m - 1, day, hours, minutes);
  const offsetMin = -date.getTimezoneOffset();
  const sign = offsetMin >= 0 ? "+" : "-";
  const oh = Math.floor(Math.abs(offsetMin) / 60);
  const om = Math.abs(offsetMin) % 60;
  const offset = `${sign}${String(oh).padStart(2, "0")}:${String(om).padStart(2, "0")}`;
  return `${y}-${String(m).padStart(2, "0")}-${String(day).padStart(2, "0")}T${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:00${offset}`;
}

function mapUiItemToUpsert(
  item: AnnouncementItem,
  companyId: number,
): ApiComunicadoUpsertItem {
  const publishNow = item.publishNow ?? true;
  const publishStartAt =
    publishNow || !toStr(item.publishFromDate)
      ? null
      : dateTimeToIso(item.publishFromDate, item.publishFromTime);
  const publishEndAt = dateTimeToIso(item.showUntilDate, item.showUntilTime);

  const base: ApiComunicadoUpsertItem = {
    companyId,
    isEnabled: item.statusActive ?? true,
    title: toStr(item.title),
    description: toStr(item.description),
    publishMode: publishNow ? "NOW" : "SCHEDULED",
    publishStartAt,
    publishEndAt,
    logoUrl: item.logoUrl ? toStr(item.logoUrl) : null,
  };

  if (item.comunicadoId != null && Number.isFinite(item.comunicadoId)) {
    base.comunicadoId = Number(item.comunicadoId);
  }

  return base;
}

export function mapSectionToAnnouncementsRequest(
  section: { items: AnnouncementItem[] },
  companyId: number,
): { items: ApiComunicadoUpsertItem[] } {
  const items = (section.items ?? []).map((item) =>
    mapUiItemToUpsert(item, companyId),
  );
  return { items };
}
