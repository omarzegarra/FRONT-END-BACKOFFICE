"use client";

import { useRouter } from "next/navigation";
import { InvestorSerieCronograma } from "../components/InvestorSerieCronograma";
import { useInversionistasPosicionQuery } from "modules/gestion-emisiones/hooks/queries/useInversionistasPosicionQuery";

interface Props {
  investorId: string;
  numeroEmision: number;
  nemonicos: string[];
}

export const InvestorSerieCronogramaContainer = ({
  investorId,
  numeroEmision,
  nemonicos,
}: Props) => {
  const router = useRouter();
  const { data: investors = [] } = useInversionistasPosicionQuery("", "");
  const investorName =
    investors.find((investor) => investor.id === investorId)?.name ??
    investorId;

  return (
    <InvestorSerieCronograma
      investorId={investorId}
      investorName={investorName}
      numeroEmision={numeroEmision}
      nemonicos={nemonicos}
      onBack={() =>
        router.push(`/intranet/gestion-emisiones/inversionista/${investorId}`)
      }
    />
  );
};
