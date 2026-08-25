"use client";

import { SimulatorProvider } from "../provider/SimulatorProvider";
import { SimulatorInvestmentFunds } from "../ui/SimulatorInvestmentFunds";


export const SimulatorLayout = () => {
  return (
      <SimulatorProvider>
        <SimulatorInvestmentFunds />
      </SimulatorProvider>
  )
}
