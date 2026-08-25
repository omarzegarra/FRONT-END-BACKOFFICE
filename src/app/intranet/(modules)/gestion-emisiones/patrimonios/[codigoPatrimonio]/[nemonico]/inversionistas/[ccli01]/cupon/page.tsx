import { CuponInversionistaContainer } from "modules/gestion-emisiones/components/patrimonios/container/CuponInversionistaContainer";

export default async function CuponInversionistaPage({
  params,
}: {
  params: Promise<{
    codigoPatrimonio: string;
    nemonico: string;
    ccli01: string;
  }>;
}) {
  const { codigoPatrimonio, nemonico, ccli01 } = await params;

  return (
    <CuponInversionistaContainer
      codigoPatrimonio={decodeURIComponent(codigoPatrimonio)}
      nemonico={decodeURIComponent(nemonico)}
      ccli01={decodeURIComponent(ccli01)}
    />
  );
}
