"use client";

import { ProfileExpirationFund } from "../const";
import { ClientFundExpProvider } from "../provider/ClientFundExpProvider";
import { ClientFundExpManage } from "../ui/ClientFundExpManage";

interface Props {
  profile: ProfileExpirationFund;
}

export const ClientFundExpLayout = ({profile} : Props) => {
  return (
    <ClientFundExpProvider profile={profile}>
      <ClientFundExpManage />
    </ClientFundExpProvider>

  )
}
