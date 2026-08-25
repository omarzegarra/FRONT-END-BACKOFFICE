import { CronogramaDashboardContainer } from "modules/gestion-emisiones/components/cronograma/container/CronogramaDashboardContainer";

export default async function CronogramaPage({
  params,
}: {
  params: Promise<{ patrimonioSlug: string; emisionId: string }>;
}) {
  const { patrimonioSlug, emisionId } = await params;

  return (
    <CronogramaDashboardContainer
      patrimonioSlug={patrimonioSlug}
      emisionId={emisionId}
    />
  );
}
