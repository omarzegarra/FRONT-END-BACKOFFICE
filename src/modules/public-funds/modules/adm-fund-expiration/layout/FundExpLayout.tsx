"use client";

import { FundExpirationProvider } from "../provider/FundExpirationProvider";
import { FundExpManage } from "../ui/FundExpManage";


export const FundExpLayout = () => {
  return (
    <FundExpirationProvider >
      <FundExpManage />
    </FundExpirationProvider>
  )
}
