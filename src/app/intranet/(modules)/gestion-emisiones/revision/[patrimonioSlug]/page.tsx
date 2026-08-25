import { DashboardContainer } from "modules/gestion-emisiones/components/dashboard/container/DashboardContainer";

interface Props {
  params: Promise<{
    patrimonioSlug: string;
  }>;
}

export default async function RevisionPatrimonioPage({ params }: Props) {
  const { patrimonioSlug } = await params;
  return (
    <DashboardContainer
      patrimonioSlug={patrimonioSlug}
      title="revision"
      mode="revision"
    />
  );
}
