"use client";

import { CorporateWebsiteContainer } from "modules/corporate-website/container/CorporateWebsiteContainer";
import { ProtectedCorporateWebsitePage } from "modules/corporate-website/components/ProtectedCorporateWebsitePage";
import { Suspense } from "react";

export default function LeadContactPage() {
  return (
    <Suspense>
      <ProtectedCorporateWebsitePage pageType="leads">
        <CorporateWebsiteContainer pageType="leads" leadsSlug="leads-contact" />
      </ProtectedCorporateWebsitePage>
    </Suspense>
  );
}
