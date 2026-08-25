"use client";

import { ConcilConfigProvider } from "../provider/ConcilConfigProvider";
import { ConciliationsConfig } from "../ui/components/ConciliationsConfig"

export const ConciliationConfigLayout = () => {
  return (
    <ConcilConfigProvider>
      <ConciliationsConfig />
    </ConcilConfigProvider>
  )
}