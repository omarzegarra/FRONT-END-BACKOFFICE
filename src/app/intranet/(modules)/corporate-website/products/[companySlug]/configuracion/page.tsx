"use client";

import { CorporateWebsiteContainer } from "modules/corporate-website/container/CorporateWebsiteContainer";
import { ProtectedCorporateWebsitePage } from "modules/corporate-website/components/ProtectedCorporateWebsitePage";
import { Suspense, use } from "react";

interface ProductsCompanyConfiguracionPageProps {
  params: Promise<{ companySlug: string }>;
}

export default function ProductsCompanyConfiguracionPage(props: ProductsCompanyConfiguracionPageProps) {
  const params = use(props.params);
  return (
    <Suspense>
      <ProtectedCorporateWebsitePage pageType="products">
        <CorporateWebsiteContainer
          pageType="products"
          productCompanySlug={params.companySlug}
        />
      </ProtectedCorporateWebsitePage>
    </Suspense>
  );
}
