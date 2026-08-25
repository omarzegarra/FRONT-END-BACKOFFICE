"use client";

import { CuponInversionista } from "../components/cupon/CuponInversionista";
import { useCuponInversionistaPage } from "modules/gestion-emisiones/hooks/features/useCuponInversionistaPage";

export const CuponInversionistaContainer = ({
  codigoPatrimonio,
  nemonico,
  ccli01,
}: {
  codigoPatrimonio: string;
  nemonico: string;
  ccli01: string;
}) => {
  const model = useCuponInversionistaPage({
    codigoPatrimonio,
    nemonico,
    ccli01,
  });
  return <CuponInversionista model={model} />;
};
