import { PosicionInversionistaContainer } from "modules/gestion-emisiones/components/inversionista/container/PosicionInversionistaContainer";

export default async function InvestorDetailPage({
  params,
}: {
  params: Promise<{ investorId: string }>;
}) {
  const { investorId } = await params;
  return <PosicionInversionistaContainer investorId={investorId} />;
}
