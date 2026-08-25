import { PatrimoniosContainer } from "modules/gestion-emisiones/components/patrimonios/container/PatrimoniosContainer";

export default async function PatrimonioPage({
  params,
}: {
  params: Promise<{ codigoPatrimonio: string }>;
}) {
  const { codigoPatrimonio } = await params;
  return (
    <PatrimoniosContainer
      codigoPatrimonio={decodeURIComponent(codigoPatrimonio)}
    />
  );
}
