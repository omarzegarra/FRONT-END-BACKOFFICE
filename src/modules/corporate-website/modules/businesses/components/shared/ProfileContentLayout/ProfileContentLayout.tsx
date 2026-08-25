import type { BusinessProfileTabId } from "../../../interfaces/BusinessProfile";
import type { ReactNode } from "react";

interface ProfileContentLayoutProps {
  tabId: BusinessProfileTabId;
  children: ReactNode;
}

export const ProfileContentLayout = ({ tabId, children }: ProfileContentLayoutProps) => {
  const contentClassName =
    tabId === "announcement" ? "rounded-xl" : "bg-white rounded-xl p-6";

  return <div className={contentClassName}>{children}</div>;
};
