"use client";

import { CorporateWebsiteContainer } from "modules/corporate-website/container/CorporateWebsiteContainer";
import { ProtectedCorporateWebsitePage } from "modules/corporate-website/components/ProtectedCorporateWebsitePage";
import { Suspense } from "react";

export default function ProductsPage() {
  return (
    <Suspense>
      <ProtectedCorporateWebsitePage pageType="products">
        <CorporateWebsiteContainer pageType="products" />
      </ProtectedCorporateWebsitePage>
    </Suspense>
  );
}
