"use client";

import { CorporateWebsiteContainer } from "modules/corporate-website/container/CorporateWebsiteContainer";
import { ProtectedCorporateWebsitePage } from "modules/corporate-website/components/ProtectedCorporateWebsitePage";
import { Suspense } from "react";

export default function HomePage() {
  return (
    <Suspense>
      <ProtectedCorporateWebsitePage pageType="home">
        <CorporateWebsiteContainer pageType="home" />
      </ProtectedCorporateWebsitePage>
    </Suspense>
  );
}
