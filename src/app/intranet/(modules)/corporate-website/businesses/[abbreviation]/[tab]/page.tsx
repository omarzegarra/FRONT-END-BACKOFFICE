import { Suspense } from "react";
import { BusinessProfilePageContainer } from "modules/corporate-website/modules/businesses";

interface BusinessProfileTabPageProps {
  params: Promise<{ abbreviation: string; tab: string }>;
}

export default async function BusinessProfileTabPage({ params }: BusinessProfileTabPageProps) {
  const resolved = await params;
  const abbreviation = decodeURIComponent(resolved.abbreviation ?? "");
  return (
    <Suspense fallback={null}>
      <BusinessProfilePageContainer abbreviation={abbreviation} tabSlug={resolved.tab} />
    </Suspense>
  );
}
