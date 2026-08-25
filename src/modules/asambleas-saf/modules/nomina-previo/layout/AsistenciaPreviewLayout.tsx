"use client";

import { AsistenciaPreviewProvider } from "../provider/AsistenciaPreviewProvider";
import { AsistenciaPreview } from "../ui/AsistenciaPreview";

export const AsistenciaPreviewLayout = () => {
  return (
    <AsistenciaPreviewProvider>
        <AsistenciaPreview />
    </AsistenciaPreviewProvider>
  )
}