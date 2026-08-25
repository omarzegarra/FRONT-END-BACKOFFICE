"use client";

import { RedemptionCalculatorProvider } from "../provider/RedemptionCalculatorProvider";
import { RedemptionCalculator } from "../ui/RedemptionCalculator";


export const RedemptionCalculatorLayout = () => {
  return (
      <RedemptionCalculatorProvider>
        <RedemptionCalculator />
      </RedemptionCalculatorProvider>
  )
}
