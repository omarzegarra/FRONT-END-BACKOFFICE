import { Control } from "react-hook-form";

export interface CookiesSectionProps {
  control: Control<any>;
  nameConfig: {
    cookiePolicy: string;
    cookiePolicyUrl: string;
    cookiePopupConfig: string;
    requiredCookies: string;
    optionalCookies: string;
  };
}
