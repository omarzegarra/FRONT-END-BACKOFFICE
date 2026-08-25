"use client";

import { RoundedMonitorIcon } from "@global/icons";
import { usePathname } from "next/navigation";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import { useAuthStore } from "@global/store/auth/useAuthStore";

interface WelcomeProps {
  title?: string;
}

export const Welcome = ({ title }: WelcomeProps = {}) => {
  const moduleSelected = useNavigationStore((state) => state.moduleSelected);
  const pathname = usePathname();

  const fullname = useAuthStore((state) => state.fullname);

  const resolvedTitle = title ?? moduleSelected?.title;

  const moduleTitle =
    pathname !== "/intranet/" && resolvedTitle
      ? ` al módulo de ${resolvedTitle}`
      : "";

  return (
    <>
      <div className="px-5 py-[26px] bg-white w-full rounded-[10px]">
        <div className="flex items-center">
          <RoundedMonitorIcon sx={{ fontSize: "50px", textColor: "#FFFFFF", fill:"#FFFFFF" }} />
          <div className="ml-3 text-black">
            <h4 className="font-normal text-sm">Intranet Coril</h4>
            <h3 className="font-medium text-2xl">Bienvenido{moduleTitle}</h3>
          </div>
        </div>
        <p className="text-black text-lg font-normal mt-5">
          Bienvenido Sr(a) <span className="font-medium">{fullname}</span>
        </p>
        <p className="mt-5 text-black font-normal text-lg">
          {pathname === "/intranet/" && `Seleccione un Módulo para iniciar`}
        </p>
      </div>
      {/* <NavigationButtons /> */}
    </>
  );
};
