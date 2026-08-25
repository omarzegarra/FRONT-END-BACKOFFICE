import { InvestorCronogramaContainer } from "modules/gestion-emisiones/components/inversionista/container/InvestorCronogramaContainer";
import { InvestorSerieCronogramaContainer } from "modules/gestion-emisiones/components/inversionista/container/InvestorSerieCronogramaContainer";

export default async function InvestorCronogramaPage({
  params,
  searchParams,
}: {
  params: Promise<{ investorId: string; mnemonic: string }>;
  searchParams?: Promise<{
    consolidado?: string;
    emision?: string;
    nemonicos?: string;
  }>;
}) {
  const { investorId, mnemonic } = await params;
  const resolvedSearchParams = await searchParams;

  const nemonicos = (resolvedSearchParams?.nemonicos ?? "")
    .split(",")
    .map((nemonico) => nemonico.trim())
    .filter(Boolean);
  const numeroEmision = Number(resolvedSearchParams?.emision);

  if (
    resolvedSearchParams?.consolidado === "1" &&
    Number.isInteger(numeroEmision) &&
    numeroEmision > 0 &&
    nemonicos.length > 0
  ) {
    return (
      <InvestorSerieCronogramaContainer
        investorId={investorId}
        numeroEmision={numeroEmision}
        nemonicos={nemonicos}
      />
    );
  }

  return (
    <InvestorCronogramaContainer investorId={investorId} mnemonic={mnemonic} />
  );
}
