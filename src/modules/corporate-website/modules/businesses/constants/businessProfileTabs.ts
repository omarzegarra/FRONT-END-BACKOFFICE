import type { BusinessProfileTabId } from "../interfaces/BusinessProfile";

export const BUSINESS_PROFILE_TABS: { id: BusinessProfileTabId; label: string }[] = [
  { id: "general", label: "Información general" },
  { id: "about", label: "Sobre la empresa" },
  { id: "team", label: "Equipo" },
  { id: "transparency", label: "Transparencia" },
  { id: "announcement", label: "Comunicado" },
];

export const BUSINESS_PROFILE_TABS_BY_ABBREVIATION: Record<
  string,
  { id: BusinessProfileTabId; label: string }[]
> = {
  sab: BUSINESS_PROFILE_TABS,
  saf: BUSINESS_PROFILE_TABS,
  "coril sab": BUSINESS_PROFILE_TABS,
  "coril saf": BUSINESS_PROFILE_TABS,
  "coril st": BUSINESS_PROFILE_TABS,
  st: BUSINESS_PROFILE_TABS,
  "coril tit": BUSINESS_PROFILE_TABS,
  tit: BUSINESS_PROFILE_TABS,
  corfid: BUSINESS_PROFILE_TABS,
};

export const BUSINESS_PROFILE_TAB_SLUGS: Record<BusinessProfileTabId, string> = {
  general: "general",
  about: "about",
  team: "team",
  transparency: "transparency",
  announcement: "announcement",
};
