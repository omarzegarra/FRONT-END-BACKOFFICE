"use client";

import { RevisionValoresLayout } from "../components/RevisionValoresLayout";
import { useRevisionValores } from "modules/gestion-emisiones/hooks/features/useRevisionValores";

interface Props {
  patrimonioSlug: string;
  emisionId: string;
}

export const RevisionValoresContainer = ({
  patrimonioSlug,
  emisionId,
}: Props) => {
  const {
    investors,
    accionRealizada,
    hasPendientes,
    isAprobando,
    isRechazando,
    handleBack,
    handleAprobar,
    handleRechazar,
  } = useRevisionValores(patrimonioSlug, emisionId);

  return (
    <RevisionValoresLayout
      onBack={handleBack}
      investors={investors}
      estado={hasPendientes ? "Pendiente" : "Completado"}
      onAprobar={handleAprobar}
      onRechazar={handleRechazar}
      accionRealizada={accionRealizada}
      hasPendientes={hasPendientes}
      isAprobando={isAprobando}
      isRechazando={isRechazando}
    />
  );
};
