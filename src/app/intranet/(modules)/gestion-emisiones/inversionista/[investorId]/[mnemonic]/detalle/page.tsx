import { InvestorEmissionDetailContainer } from "modules/gestion-emisiones/components/inversionista/container/InvestorEmissionDetailContainer";

export default async function InvestorEmissionDetailPage({
  params,
}: {
  params: Promise<{ investorId: string; mnemonic: string }>;
}) {
  const { investorId, mnemonic } = await params;
  return (
    <InvestorEmissionDetailContainer
      investorId={investorId}
      mnemonic={mnemonic}
    />
  );
}
