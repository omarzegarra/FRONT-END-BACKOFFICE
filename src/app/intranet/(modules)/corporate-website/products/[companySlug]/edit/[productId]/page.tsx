"use client";

import { useParams } from "next/navigation";
import { CorporateWebsiteContainer } from "modules/corporate-website/container/CorporateWebsiteContainer";
import { ProtectedCorporateWebsitePage } from "modules/corporate-website/components/ProtectedCorporateWebsitePage";
import { Suspense } from "react";

export default function ProductsEditPage() {
  const params = useParams();
  const companySlug =
    typeof params?.companySlug === "string" ? params.companySlug : undefined;
  const productId =
    typeof params?.productId === "string" ? params.productId : undefined;

  return (
    <Suspense>
      <ProtectedCorporateWebsitePage pageType="products">
        <CorporateWebsiteContainer
          pageType="products"
          productCompanySlug={companySlug}
          productSubPage="edit"
          productEditId={productId}
        />
      </ProtectedCorporateWebsitePage>
    </Suspense>
  );
}
