import { RegistrationModuleContainer } from "modules/gestion-emisiones/components/registro/container/RegistrationModuleContainer";

interface Props {
  params: Promise<{
    patrimonioSlug: string;
    emisionId: string;
  }>;
}

export default async function EditRegistrationPage({ params }: Props) {
  const { patrimonioSlug, emisionId } = await params;

  return (
    <RegistrationModuleContainer
      patrimonioSlug={patrimonioSlug}
      emisionId={emisionId}
    />
  );
}