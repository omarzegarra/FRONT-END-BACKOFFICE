"use client";

import { useParams } from "next/navigation";
import { CorporateWebsiteContainer } from "modules/corporate-website/container/CorporateWebsiteContainer";
import { ProtectedCorporateWebsitePage } from "modules/corporate-website/components/ProtectedCorporateWebsitePage";
import { Suspense } from "react";

export default function NewsEditPage() {
  const params = useParams();
  const id = typeof params?.id === "string" ? params.id : undefined;

  return (
    <Suspense>
      <ProtectedCorporateWebsitePage pageType="news">
        <CorporateWebsiteContainer
          pageType="news"
          newsSubPage="edit"
          newsEditId={id}
        />
      </ProtectedCorporateWebsitePage>
    </Suspense>
  );
}
