import { ValoresDashboardContainer } from "modules/gestion-emisiones/components/valores/container/ValoresDashboardContainer";

export default async function GestionValoresPage({
  params,
}: {
  params: Promise<{ patrimonioSlug: string; emisionId: string }>;
}) {
  const { patrimonioSlug, emisionId } = await params;
  return (
    <ValoresDashboardContainer
      patrimonioSlug={patrimonioSlug}
      emisionId={emisionId}
    />
  );
}
