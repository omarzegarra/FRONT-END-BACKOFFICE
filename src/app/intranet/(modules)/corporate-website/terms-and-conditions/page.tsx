"use client";

import { CorporateWebsiteContainer } from "modules/corporate-website/container/CorporateWebsiteContainer";
import { ProtectedCorporateWebsitePage } from "modules/corporate-website/components/ProtectedCorporateWebsitePage";
import { Suspense } from "react";

export default function TermsAndConditionsPage() {
  return (
    <Suspense>
      <ProtectedCorporateWebsitePage pageType="legal">
        <CorporateWebsiteContainer pageType="legal" legalSlug="terms-and-conditions" />
      </ProtectedCorporateWebsitePage>
    </Suspense>
  );
}
