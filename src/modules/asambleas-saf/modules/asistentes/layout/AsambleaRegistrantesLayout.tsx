"use client";

import { AsambleaRegistrantesProvider } from "../provider/AsambleaRegistrantesProvider";
import { AsambleaRegistrantes } from "../ui/AsambleaRegistrantes";

export const AsambleaRegistrantesLayout = () => {
  return (
    <AsambleaRegistrantesProvider>
        <AsambleaRegistrantes />
    </AsambleaRegistrantesProvider>
  )
}