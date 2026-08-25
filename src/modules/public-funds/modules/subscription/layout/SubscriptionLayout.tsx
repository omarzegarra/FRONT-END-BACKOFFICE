"use client";

import { Perfil } from "modules/public-funds/interfaces/public-funds.interface";
import { SubscriptionFundProvider } from "../provider/SubscriptionFundProvider";
import { SubscriptionInvestmentFund } from "../ui/SubscriptionInvestmentFund";

interface Props {
  perfil: Perfil;
}

export const SubscriptionsLayout = ({perfil} : Props) => {
  return (
    <SubscriptionFundProvider perfil={perfil}>
      <SubscriptionInvestmentFund/>
    </SubscriptionFundProvider>
  )
}
