import { Suspense } from "react";
import { BusinessProfilePageContainer } from "modules/corporate-website/modules/businesses";

interface BusinessProfilePageProps {
  params: Promise<{ abbreviation: string }>;
}

export default async function BusinessProfilePage({ params }: BusinessProfilePageProps) {
  const resolved = await params;
  const abbreviation = decodeURIComponent(resolved.abbreviation ?? "");
  return (
    <Suspense fallback={null}>
      <BusinessProfilePageContainer abbreviation={abbreviation} />
    </Suspense>
  );
}
