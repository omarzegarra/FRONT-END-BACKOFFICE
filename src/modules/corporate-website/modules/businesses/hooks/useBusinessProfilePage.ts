"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { getTabIdFromSlug, toBusinessSlug } from "../utils";
import { getStableSlug } from "../utils/businessProfileTabs";
import type { BusinessProfileTabId } from "../interfaces/BusinessProfile";

interface UseBusinessProfilePageParams {
  abbreviation: string;
  tabSlug?: string;
  companyId?: number;
}

export function useBusinessProfilePage({
  abbreviation,
  tabSlug,
  companyId,
}: UseBusinessProfilePageParams): { tabId: BusinessProfileTabId; shouldRender: boolean } {
  const router = useRouter();

  const tabId: BusinessProfileTabId = useMemo(
    () => (tabSlug ? (getTabIdFromSlug(tabSlug) ?? "general") : "general"),
    [tabSlug],
  );

  const shouldRender = useMemo(() => {
    if (!tabSlug) return true;
    const resolved = getTabIdFromSlug(tabSlug);
    return Boolean(resolved && resolved !== "general");
  }, [tabSlug]);

  useEffect(() => {
    if (!tabSlug || shouldRender) return;
    const slug = companyId ? getStableSlug(companyId, abbreviation) : toBusinessSlug(abbreviation);
    router.replace(`/intranet/corporate-website/businesses/${slug}`);
  }, [tabSlug, abbreviation, shouldRender, router, companyId]);

  return { tabId, shouldRender };
}
