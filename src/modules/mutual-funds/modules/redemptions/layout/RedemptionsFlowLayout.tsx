"use client";

import { RedemptionsPage, RescueProfile } from "../ui/RedemptionsPage";

interface RedemptionsFlowLayoutProps {
  profile: RescueProfile;
}

export const RedemptionsFlowLayout = ({ profile }: RedemptionsFlowLayoutProps) => {
  return <RedemptionsPage forcedProfile={profile} />;
};
