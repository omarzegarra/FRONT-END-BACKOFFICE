"use client";

import { CorporateWebsiteContainer } from "modules/corporate-website/container/CorporateWebsiteContainer";
import { ProtectedCorporateWebsitePage } from "modules/corporate-website/components/ProtectedCorporateWebsitePage";
import { Suspense } from "react";

export default function GeneralPage() {
  return (
    <Suspense>
      <ProtectedCorporateWebsitePage pageType="configuration">
        <CorporateWebsiteContainer pageType="configuration" configurationSlug="general" />
      </ProtectedCorporateWebsitePage>
    </Suspense>
  );
}
