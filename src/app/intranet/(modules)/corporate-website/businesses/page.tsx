"use client";

import { CorporateWebsiteContainer } from "modules/corporate-website/container/CorporateWebsiteContainer";
import { ProtectedCorporateWebsitePage } from "modules/corporate-website/components/ProtectedCorporateWebsitePage";
import { Suspense } from "react";

export default function BusinessesPage() {
  return (
    <Suspense>
      <ProtectedCorporateWebsitePage pageType="businesses">
        <CorporateWebsiteContainer pageType="businesses" />
      </ProtectedCorporateWebsitePage>
    </Suspense>
  );
}
