import type { BusinessProfileTabId } from "../interfaces/BusinessProfile";
import {
  BUSINESS_PROFILE_TABS,
  BUSINESS_PROFILE_TABS_BY_ABBREVIATION,
  BUSINESS_PROFILE_TAB_SLUGS,
} from "../constants/businessProfileTabs";

export const BUSINESS_STABLE_SLUGS: Record<number, string> = {
  1: "sab",
  2: "saf",
  3: "st",
  4: "corfid",
};

export function getStableSlug(id: number, abbreviation: string): string {
  if (!abbreviation) return BUSINESS_STABLE_SLUGS[id] || "";
  return BUSINESS_STABLE_SLUGS[id] || toBusinessSlug(abbreviation);
}

export function toBusinessSlug(abbreviation: string): string {
  if (!abbreviation) return "";
  return abbreviation
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-");
}

export function normalizeAbbreviationForLookup(abbreviation: string): string {
  return abbreviation.toLowerCase().trim().replace(/-/g, " ");
}

export function getTabLabel(
  tabId: BusinessProfileTabId,
  abbreviation?: string,
): string {
  const key = abbreviation ? normalizeAbbreviationForLookup(abbreviation) : "";
  const tabs =
    key && BUSINESS_PROFILE_TABS_BY_ABBREVIATION[key]
      ? BUSINESS_PROFILE_TABS_BY_ABBREVIATION[key]
      : BUSINESS_PROFILE_TABS;
  return tabs.find((t) => t.id === tabId)?.label ?? tabId;
}

export function getTabPath(id: number, abbreviation: string, tabId: BusinessProfileTabId): string {
  const base = `/intranet/corporate-website/businesses/${getStableSlug(id, abbreviation)}`;
  if (tabId === "general") return base;
  return `${base}/${BUSINESS_PROFILE_TAB_SLUGS[tabId]}`;
}

export function getBolsappAdminPath(id: number, abbreviation: string): string {
  return `${getTabPath(id, abbreviation, "about")}/bolsapp`;
}

export function getCambipointAdminPath(id: number, abbreviation: string): string {
  return `${getTabPath(id, abbreviation, "about")}/cambipoint`;
}

export function getFondosInversionAdminPath(id: number, abbreviation: string): string {
  return `${getTabPath(id, abbreviation, "about")}/fondos-inversion`;
}

export function getFondosMutuosAdminPath(id: number, abbreviation: string): string {
  return `${getTabPath(id, abbreviation, "about")}/fondos-mutuos`;
}

export function getTabIdFromSlug(slug: string): BusinessProfileTabId | null {
  const entry = Object.entries(BUSINESS_PROFILE_TAB_SLUGS).find(
    ([, s]) => s === slug.toLowerCase(),
  );
  return (entry?.[0] as BusinessProfileTabId) ?? null;
}
