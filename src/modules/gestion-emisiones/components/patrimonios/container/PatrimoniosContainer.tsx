"use client";

import { useRouter } from "next/navigation";
import { PatrimoniosPosicion } from "../components/posicion/PatrimoniosPosicion";
import { usePatrimoniosPosicionPage } from "modules/gestion-emisiones/hooks/features/usePatrimoniosPosicionPage";
import { PatrimonioOption } from "modules/gestion-emisiones/types/patrimonioPosicion.types";

export const PatrimoniosContainer = ({
  codigoPatrimonio,
}: {
  codigoPatrimonio?: string;
}) => {
  const router = useRouter();
  const handlePatrimonioSelect = (patrimonio: PatrimonioOption) => {
    router.push(
      `/intranet/gestion-emisiones/patrimonios/${encodeURIComponent(patrimonio.codsubg)}`,
    );
  };
  const props = usePatrimoniosPosicionPage(
    codigoPatrimonio,
    handlePatrimonioSelect,
  );
  return <PatrimoniosPosicion {...props} />;
};
