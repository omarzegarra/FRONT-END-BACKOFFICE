"use client";

import { ValoresLayout } from "../components/ValoresLayout";
import { useValoresDashboard } from "modules/gestion-emisiones/hooks/features/useValoresDashboard";

interface Props {
  patrimonioSlug: string;
  emisionId: string;
}

export const ValoresDashboardContainer = ({
  patrimonioSlug,
  emisionId,
}: Props) => {
  const {
    investors,
    isLoading,
    handleBack,
    openModal,
    isModalOpen,
    handleCloseModal,
    transfer,
    isTransferring,
    moneda,
  } = useValoresDashboard(patrimonioSlug, emisionId);

  return (
    <ValoresLayout
      onBack={handleBack}
      onTransfer={openModal}
      investors={investors}
      isLoading={isLoading}
      isModalOpen={isModalOpen}
      onCloseModal={handleCloseModal}
      onPerformTransfer={(fromId, toId, quantity) =>
        transfer({ fromId, toId, quantity })
      }
      isTransferring={isTransferring}
      moneda={moneda}
    />
  );
};
