"use client";

import { Perfil } from "modules/mutual-funds/interfaces/mutual-funds.interface";
import { FMSubscriptionFundProvider } from "../provider/FMSubscriptionFundProvider";
import { FMSubscriptionInvestmentFund } from "../ui/FMSubscriptionInvestmentFund";

interface Props {
  perfil: Perfil;
}

export const FMSubscriptionLayout = ({perfil} : Props) => {
  return (
    <FMSubscriptionFundProvider perfil={perfil}>
      <FMSubscriptionInvestmentFund/>
    </FMSubscriptionFundProvider>
  )
}
