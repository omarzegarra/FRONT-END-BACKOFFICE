"use client";

import { SetupAsambleaProvider } from "../provider/SetupAsambleaProvider";
import { SetupAsambleas } from "../ui/SetupAsambleas";

export const SetupAsambleaLayout = () => {
  return (
      <SetupAsambleaProvider>
        <SetupAsambleas />
     </SetupAsambleaProvider>
  )
}