"use client";

import { GestionConvProvider } from "../provider/ConvocatoriaProvider";
import { GestionConvocatoria } from "../ui/GestionConvocatoria";

export const ConvocatoriaLayout = () => {
  return (
    <GestionConvProvider>
        <GestionConvocatoria />
    </GestionConvProvider>
  )
}