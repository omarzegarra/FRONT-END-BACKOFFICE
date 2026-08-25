"use client";

import { CorporateWebsiteContainer } from "modules/corporate-website/container/CorporateWebsiteContainer";
import { ProtectedCorporateWebsitePage } from "modules/corporate-website/components/ProtectedCorporateWebsitePage";
import { Suspense, use } from "react";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function LeadProductDetailPage(props: PageProps) {
  const params = use(props.params);
  const { id } = params;

  return (
    <Suspense>
      <ProtectedCorporateWebsitePage pageType="leads">
        <CorporateWebsiteContainer
          pageType="leads"
          leadsSlug="leads-product"
          leadsSubPage="detail"
          leadId={id}
        />
      </ProtectedCorporateWebsitePage>
    </Suspense>
  );
}
