import { PatrimonioInversionistasContainer } from "modules/gestion-emisiones/components/patrimonios/container/PatrimonioInversionistasContainer";

export default async function PatrimonioInversionistasPage({
  params,
}: {
  params: Promise<{ codigoPatrimonio: string; nemonico: string }>;
}) {
  const { codigoPatrimonio, nemonico } = await params;
  return (
    <PatrimonioInversionistasContainer
      codigoPatrimonio={decodeURIComponent(codigoPatrimonio)}
      nemonico={decodeURIComponent(nemonico)}
    />
  );
}
