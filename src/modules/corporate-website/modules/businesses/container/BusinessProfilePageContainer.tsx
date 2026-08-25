"use client";

import type { ReactNode } from "react";
import { Box } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { getBusinesses } from "modules/corporate-website/modules/businesses/services/businesses.service";
import { corporateWebsiteQueryKeys } from "modules/corporate-website/constants/query-keys";
import { SabProfileContainer } from "../components/sab";
import { SafProfileContainer } from "../components/saf";
import { StProfileContainer } from "../components/st";
import { CorfidProfileContainer } from "../components/corfid";
import { BolsappAdminView } from "../components/sab/modules/about-company/components/bolsapp-admin";
import { CambipointAdminView } from "../components/sab/modules/about-company/components/cambipoint-admin";
import { FondosInversionAdminView } from "../components/saf/modules/about-company/components/fondos-inversion-admin";
import { FondosMutuosAdminView } from "../components/saf/modules/about-company/components/fondos-mutuos-admin";
import { CORPORATE_WEBSITE_CONTAINER_STYLES } from "modules/corporate-website/constants";
import { useBusinessProfilePage } from "../hooks/useBusinessProfilePage";
import { useBusinessProfileRouting } from "../hooks/useBusinessProfileRouting";
import { getStableSlug } from "../utils/businessProfileTabs";

interface BusinessProfilePageContainerProps {
  abbreviation: string;
  tabSlug?: string;
  appSlug?: string;
}

export const BusinessProfilePageContainer = ({
  abbreviation: slugFromUrl,
  tabSlug,
  appSlug,
}: BusinessProfilePageContainerProps) => {
  const { data: businesses = [] } = useQuery({
    queryKey: corporateWebsiteQueryKeys.businesses,
    queryFn: getBusinesses,
  });

  const business = businesses.find(
    (b) => getStableSlug(b.id, b.abbreviation) === slugFromUrl,
  );

  const abbreviation = business?.abbreviation || slugFromUrl;

  const { tabId, shouldRender } = useBusinessProfilePage({
    abbreviation,
    tabSlug,
    companyId: business?.id,
  });
  const {
    viewId,
    abbreviation: abbr,
    tabId: tid,
  } = useBusinessProfileRouting({
    abbreviation,
    companyId: business?.id,
    tabId,
    appSlug,
  });

  if (!shouldRender) return null;

  const layoutProps = {
    className: "flex flex-col h-full bg-transparent" as const,
    sx: CORPORATE_WEBSITE_CONTAINER_STYLES.container,
  };

  const views: Record<string, ReactNode> = {
    bolsapp: <BolsappAdminView abbreviation={abbr} />,
    cambipoint: <CambipointAdminView abbreviation={abbr} />,
    "fondos-inversion": <FondosInversionAdminView abbreviation={abbr} />,
    "fondos-mutuos": <FondosMutuosAdminView abbreviation={abbr} />,
    saf: <SafProfileContainer abbreviation={abbr} tabId={tid!} />,
    st: <StProfileContainer abbreviation={abbr} tabId={tid!} />,
    corfid: <CorfidProfileContainer abbreviation={abbr} tabId={tid!} />,
    sab: <SabProfileContainer abbreviation={abbr} tabId={tid!} />,
  };

  const content = viewId ? views[viewId] : views.sab;

  return <Box {...layoutProps}>{content}</Box>;
};
