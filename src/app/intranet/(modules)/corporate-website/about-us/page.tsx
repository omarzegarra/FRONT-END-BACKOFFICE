"use client";

import { CorporateWebsiteContainer } from "modules/corporate-website/container/CorporateWebsiteContainer";
import { ProtectedCorporateWebsitePage } from "modules/corporate-website/components/ProtectedCorporateWebsitePage";
import { Suspense } from "react";

export default function AboutUsPage() {
  return (
    <Suspense>
      <ProtectedCorporateWebsitePage pageType="about-us">
        <CorporateWebsiteContainer pageType="about-us" />
      </ProtectedCorporateWebsitePage>
    </Suspense>
  );
}
