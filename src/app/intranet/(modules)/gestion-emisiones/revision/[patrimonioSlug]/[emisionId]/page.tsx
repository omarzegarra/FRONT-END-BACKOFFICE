import { RevisionDetailContainer } from "modules/gestion-emisiones/components/revision-detail/container/RevisionDetailContainer";

interface Props {
  params: Promise<{
    patrimonioSlug: string;
    emisionId: string;
  }>;
}

export default async function RevisionDetailPage({ params }: Props) {
  const { patrimonioSlug, emisionId } = await params;
  return (
    <RevisionDetailContainer
      patrimonioSlug={patrimonioSlug}
      emisionId={emisionId}
    />
  );
}
