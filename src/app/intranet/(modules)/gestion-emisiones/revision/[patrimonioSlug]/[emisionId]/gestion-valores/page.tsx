import { RevisionValoresContainer } from "modules/gestion-emisiones/components/valores/container/RevisionValoresContainer";

export default async function RevisionGestionValoresPage({
  params,
}: {
  params: Promise<{ patrimonioSlug: string; emisionId: string }>;
}) {
  const { patrimonioSlug, emisionId } = await params;
  return (
    <RevisionValoresContainer
      patrimonioSlug={patrimonioSlug}
      emisionId={emisionId}
    />
  );
}
