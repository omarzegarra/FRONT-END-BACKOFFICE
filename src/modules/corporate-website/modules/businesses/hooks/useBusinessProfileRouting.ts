import { useMemo } from "react";
import { normalizeAbbreviationForLookup } from "../utils";
import type { BusinessProfileTabId } from "../interfaces/BusinessProfile";

type ProfileViewId =
  | "bolsapp"
  | "cambipoint"
  | "fondos-inversion"
  | "fondos-mutuos"
  | "saf"
  | "st"
  | "corfid"
  | "sab";

const COMPANY_ID_TO_PROFILE: Record<number, "sab" | "saf" | "st" | "corfid"> = {
  1: "sab",
  2: "saf",
  3: "st",
  4: "corfid",
};

export interface UseBusinessProfileRoutingParams {
  abbreviation: string;
  companyId?: number;
  tabId: BusinessProfileTabId | null;
  appSlug?: string;
}

export interface UseBusinessProfileRoutingResult {
  viewId: ProfileViewId | null;
  abbreviation: string;
  tabId: BusinessProfileTabId | null;
}

export const useBusinessProfileRouting = ({
  abbreviation,
  companyId,
  tabId,
  appSlug,
}: UseBusinessProfileRoutingParams): UseBusinessProfileRoutingResult => {
  return useMemo(() => {
    const appSlugLower = appSlug?.toLowerCase() ?? "";

    let profileType: "sab" | "saf" | "st" | "corfid" | null = null;

    if (companyId && COMPANY_ID_TO_PROFILE[companyId]) {
      profileType = COMPANY_ID_TO_PROFILE[companyId];
    } else {
      const abbrevNormalized = normalizeAbbreviationForLookup(abbreviation);
      if (["sab", "coril sab"].includes(abbrevNormalized)) profileType = "sab";
      else if (["saf", "coril saf"].includes(abbrevNormalized))
        profileType = "saf";
      else if (
        ["st", "coril st", "tit", "coril tit"].includes(abbrevNormalized)
      )
        profileType = "st";
      else if (abbrevNormalized === "corfid") profileType = "corfid";
    }

    if (
      profileType === "sab" &&
      tabId === "about" &&
      appSlugLower === "bolsapp"
    ) {
      return { viewId: "bolsapp", abbreviation, tabId };
    }
    if (
      profileType === "sab" &&
      tabId === "about" &&
      appSlugLower === "cambipoint"
    ) {
      return { viewId: "cambipoint", abbreviation, tabId };
    }
    if (
      profileType === "saf" &&
      tabId === "about" &&
      appSlugLower === "fondos-inversion"
    ) {
      return { viewId: "fondos-inversion", abbreviation, tabId };
    }
    if (
      profileType === "saf" &&
      tabId === "about" &&
      appSlugLower === "fondos-mutuos"
    ) {
      return { viewId: "fondos-mutuos", abbreviation, tabId };
    }
    if (profileType === "saf") return { viewId: "saf", abbreviation, tabId };
    if (profileType === "st") return { viewId: "st", abbreviation, tabId };
    if (profileType === "corfid")
      return { viewId: "corfid", abbreviation, tabId };

    return { viewId: "sab", abbreviation, tabId };
  }, [abbreviation, companyId, tabId, appSlug]);
};
