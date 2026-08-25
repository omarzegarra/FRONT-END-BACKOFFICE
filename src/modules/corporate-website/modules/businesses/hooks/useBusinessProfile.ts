"use client";

import { useState, useMemo, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { getBusinesses } from "../services/businesses.service";
import type { Business } from "../interfaces/Business";
import { toBusinessSlug } from "../utils";
import { corporateWebsiteQueryKeys } from "../../../constants/query-keys";
import { useCompanyTeam } from "./useCompanyTeam";
import { useCompanyTransparency } from "./useCompanyTransparency";
import { useCompanyAnnouncements } from "./useCompanyAnnouncements";
import { useCompanyAbout } from "./useCompanyAbout";
import { useCompanyGeneralInfo } from "./useCompanyGeneralInfo";
import type { BusinessProfileTabId } from "../interfaces/BusinessProfile";

export const useBusinessProfile = (
  abbreviation: string,
  activeTab: BusinessProfileTabId,
) => {
  const { data: businessesList = [], isLoading: isInitialLoading } = useQuery<
    Business[]
  >({
    queryKey: corporateWebsiteQueryKeys.businesses,
    queryFn: getBusinesses,
    staleTime: 1000 * 60 * 60, // 1 hora
  });

  const slug = useMemo(() => toBusinessSlug(abbreviation), [abbreviation]);
  const business = useMemo(
    () =>
      businessesList.find((b) => toBusinessSlug(b.abbreviation) === slug) ??
      null,
    [businessesList, slug],
  );

  const companyId = business?.id ?? 0;
  const isGeneralTab = activeTab === "general";
  const isTeamTab = activeTab === "team";
  const isTransparencyTab = activeTab === "transparency";
  const isAnnouncementTab = activeTab === "announcement";
  const isAboutTab = activeTab === "about";

  const { generalInfo, updateGeneralInfo, saveGeneralInfo } =
    useCompanyGeneralInfo(companyId, isGeneralTab, business?.abbreviation);
  const { aboutSection, updateAboutSection, saveAbout } = useCompanyAbout(
    companyId,
    isAboutTab,
    business?.abbreviation,
  );

  const VISIBILITY_KEYS = [
    "portadaVisible",
    "nosotrosVisible",
    "plataformasDigitalesVisible",
  ] as const;
  const shouldQuickSaveAbout = (patch: Record<string, unknown>) =>
    VISIBILITY_KEYS.some((key) => patch[key] !== undefined);

  const onAboutSectionChange = useCallback(
    (patch: Parameters<typeof updateAboutSection>[0]) => {
      updateAboutSection(patch);
      if (shouldQuickSaveAbout(patch as Record<string, unknown>)) {
        saveAbout(patch);
      }
    },
    [updateAboutSection, saveAbout],
  );

  const onAboutVisibilityChange = useCallback(
    (patch: Parameters<typeof updateAboutSection>[0]) => {
      updateAboutSection(patch);
      saveAbout(patch);
    },
    [updateAboutSection, saveAbout],
  );

  const { teamSection, updateTeamSection, saveTeam } = useCompanyTeam(
    companyId,
    isTeamTab,
  );

  const shouldQuickSaveTeam = (patch: Record<string, unknown>) =>
    patch.teamVisible !== undefined ||
    patch.directoryVisible !== undefined ||
    patch.executivesVisible !== undefined;

  const onTeamSectionChange = useCallback(
    (patch: Parameters<typeof updateTeamSection>[0]) => {
      updateTeamSection(patch);
      if (shouldQuickSaveTeam(patch as Record<string, unknown>)) {
        saveTeam(patch);
      }
    },
    [updateTeamSection, saveTeam],
  );

  const { transparencySection, updateTransparencySection, saveTransparency } =
    useCompanyTransparency(companyId, isTransparencyTab);

  const onTransparencySectionChange = useCallback(
    (
      patch: Partial<Parameters<typeof updateTransparencySection>[0]>,
      meta?: { isAutoSave?: boolean },
    ) => {
      updateTransparencySection(patch);
      if (meta?.isAutoSave) {
        saveTransparency(patch);
      }
    },
    [updateTransparencySection, saveTransparency],
  );

  const { announcementSection, updateAnnouncementSection, saveAnnouncements } =
    useCompanyAnnouncements(companyId, isAnnouncementTab);

  const [isLoading, setIsLoading] = useState(false);

  const handleSaveChanges = useCallback(async () => {
    if (companyId <= 0) return;
    setIsLoading(true);
    try {
      if (isGeneralTab) saveGeneralInfo();
      else if (isAboutTab) saveAbout(undefined, aboutSection);
      else if (isTeamTab) saveTeam(undefined, teamSection);
      else if (isTransparencyTab) saveTransparency();
      else if (isAnnouncementTab) saveAnnouncements();
    } finally {
      setIsLoading(false);
    }
  }, [
    companyId,
    isGeneralTab,
    isAboutTab,
    isTeamTab,
    isTransparencyTab,
    isAnnouncementTab,
    aboutSection,
    teamSection,
    saveGeneralInfo,
    saveAbout,
    saveTeam,
    saveTransparency,
    saveAnnouncements,
  ]);

  return {
    business,
    isInitialLoading,
    isLoading,
    generalInfo,
    updateGeneralInfo,
    aboutSection,
    updateAboutSection: onAboutSectionChange,
    onAboutVisibilityChange,
    saveAboutSection: saveAbout,
    teamSection,
    updateTeamSection: onTeamSectionChange,
    transparencySection,
    updateTransparencySection: onTransparencySectionChange,
    announcementSection,
    updateAnnouncementSection,
    handleSaveChanges,
  };
};
