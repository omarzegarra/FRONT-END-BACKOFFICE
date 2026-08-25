import { MassiveApproval } from "modules/values/modules/massiveApproval/MassiveApproval";
import { redirect } from "next/navigation";
import { Suspense } from "react";

interface Props {
  params: Promise<{
    slug: string[];
  }>
}

export default async function AprobacionMasivaPage(props: Props) {
  const params = await props.params;

  const { slug } = params;

  if(slug.length !== 2) {
    redirect('/intranet/agente-de-bolsa/mantenimiento-valores-operacionales');
  }

  return (
    <Suspense>
      <MassiveApproval
        companyCode={slug[0]}
        letterCode={slug[1]}
      />
    </Suspense>
  );
}

