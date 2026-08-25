"use client";

import { ArrowBackIcon } from "@global/icons/ArrowBackIcon";
import { useSteps } from "../hooks/useSteps";
import { usePathname } from "next/navigation";
import { RoutesRegisterCustomer } from "../consts/enum";

export const ButtonFlowBack = () => {
  const pathName = usePathname();

  const { backStep } = useSteps();

  if (pathName === RoutesRegisterCustomer.LAST_PAGE)
    return null;

  return (
    <button
      className="flex items-center gap-2 cursor-pointer justify-center absolute top-8 left-8 z-10"
      type="button"
      onClick={backStep}
    >
      <ArrowBackIcon />
      <span className="text-blue-400 hidden font-medium lg:text-base lg:block">
        Anterior
      </span>
    </button>
  );
};
