import { LiquidityIndex } from "modules/conasev/modules/liquidity-index/LiquidityIndex";
import { Suspense } from "react";

export default function IndiceDeLiquidezPage() {
  return (
    <Suspense>
      <LiquidityIndex/>
    </Suspense>
  );
}