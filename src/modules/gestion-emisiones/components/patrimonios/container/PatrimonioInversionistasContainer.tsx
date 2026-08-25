"use client";

import { PatrimonioInversionistas } from "../components/inversionistas/PatrimonioInversionistas";
import { usePatrimonioInversionistasPage } from "modules/gestion-emisiones/hooks/features/usePatrimonioInversionistasPage";

export const PatrimonioInversionistasContainer = ({
  nemonico,
  codigoPatrimonio,
}: {
  nemonico: string;
  codigoPatrimonio: string;
}) => {
  const model = usePatrimonioInversionistasPage({ nemonico, codigoPatrimonio });
  return <PatrimonioInversionistas {...model} />;
};
