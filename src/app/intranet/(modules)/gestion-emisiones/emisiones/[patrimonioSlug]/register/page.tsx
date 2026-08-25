import { RegistrationModuleContainer } from "modules/gestion-emisiones/components/registro/container/RegistrationModuleContainer";

interface Props {
  params: Promise<{
    patrimonioSlug: string;
  }>;
}

export default async function RegistrationPage({ params }: Props) {
  const { patrimonioSlug } = await params;

  return <RegistrationModuleContainer patrimonioSlug={patrimonioSlug} />;
}
