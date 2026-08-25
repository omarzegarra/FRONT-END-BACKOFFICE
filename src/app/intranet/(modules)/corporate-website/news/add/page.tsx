"use client";

import { CorporateWebsiteContainer } from "modules/corporate-website/container/CorporateWebsiteContainer";
import { ProtectedCorporateWebsitePage } from "modules/corporate-website/components/ProtectedCorporateWebsitePage";
import { Suspense } from "react";

export default function NewsAddPage() {
  return (
    <Suspense>
      <ProtectedCorporateWebsitePage pageType="news">
        <CorporateWebsiteContainer pageType="news" newsSubPage="add" />
      </ProtectedCorporateWebsitePage>
    </Suspense>
  );
}
