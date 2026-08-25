"use client";

import { ReprogramarCronogramaView } from "../components/ReprogramarCronogramaView";
import { useReprogramarCronograma } from "../hooks/useReprogramarCronograma";
import type { ReprogramarCronogramaProps } from "../types/reprogramacion.types";

export const ReprogramarCronogramaContainer = (
  props: ReprogramarCronogramaProps,
) => {
  const model = useReprogramarCronograma(props);

  return (
    <ReprogramarCronogramaView
      open={props.open}
      onClose={props.onClose}
      model={model}
      totales={props.totales}
      saldoInfo={props.saldoInfo}
      isTotalesLoading={props.isTotalesLoading ?? false}
      isSaldoLoading={props.isSaldoLoading ?? false}
      isSubmitting={props.isSubmitting ?? false}
    />
  );
};
