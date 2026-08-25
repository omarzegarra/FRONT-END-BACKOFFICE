import { Suspense } from "react";
import { BusinessProfilePageContainer } from "modules/corporate-website/modules/businesses";

interface BusinessProfileAppSlugPageProps {
  params: Promise<{ abbreviation: string; tab: string; appSlug: string }>;
}

export default async function BusinessProfileAppSlugPage({
  params,
}: BusinessProfileAppSlugPageProps) {
  const resolved = await params;
  const abbreviation = decodeURIComponent(resolved.abbreviation ?? "");
  return (
    <Suspense fallback={null}>
      <BusinessProfilePageContainer
        abbreviation={abbreviation}
        tabSlug={resolved.tab}
        appSlug={resolved.appSlug}
      />
    </Suspense>
  );
}
