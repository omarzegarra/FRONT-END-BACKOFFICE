"use client";

import { GenCartaPoderProvider } from "../provider/GenCartaPoderProvider";
import { GeneradorCartaPoder } from "../ui/GeneradorCartaPoder";

export const GenCartaPoderLayout = () => {
  return (
    <GenCartaPoderProvider>
        <GeneradorCartaPoder />
    </GenCartaPoderProvider>
  )
}