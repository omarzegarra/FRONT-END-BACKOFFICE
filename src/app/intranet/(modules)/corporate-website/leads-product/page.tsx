"use client";

import { CorporateWebsiteContainer } from "modules/corporate-website/container/CorporateWebsiteContainer";
import { ProtectedCorporateWebsitePage } from "modules/corporate-website/components/ProtectedCorporateWebsitePage";
import { Suspense } from "react";

export default function LeadProductPage() {
  return (
    <Suspense>
      <ProtectedCorporateWebsitePage pageType="leads">
        <CorporateWebsiteContainer pageType="leads" leadsSlug="leads-product" />
      </ProtectedCorporateWebsitePage>
    </Suspense>
  );
}
