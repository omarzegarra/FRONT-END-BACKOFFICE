"use client";

import { SetupFundProvider } from "../provider/SetupFundProvider"
import { SetupInvestmentFunds } from "../ui/SetupInvestmentFunds"

export const SetupFundLayout = () => {
  return (
      <SetupFundProvider>
        <SetupInvestmentFunds />
      </SetupFundProvider>
  )
}