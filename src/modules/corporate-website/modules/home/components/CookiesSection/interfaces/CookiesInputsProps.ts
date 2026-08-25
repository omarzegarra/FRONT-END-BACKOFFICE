import { Control } from "react-hook-form";

export interface CookiesInputsProps {
  control: Control<any>;
  nameConfig: {
    cookiePolicy: string;
    cookiePolicyUrl: string;
    cookiePopupConfig: string;
    requiredCookies: string;
    optionalCookies: string;
  };
}