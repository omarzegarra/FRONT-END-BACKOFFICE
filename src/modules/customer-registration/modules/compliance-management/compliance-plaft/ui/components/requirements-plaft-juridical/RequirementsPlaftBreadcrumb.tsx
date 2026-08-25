import { ArrowRightIcon } from "@global/icons/ArrowRightIcon";
import { HomeIcon } from "@global/icons";

export const RequirementsPlaftBreadcrumb = () => (
  <div className="mx-auto w-full max-w-[1440px] px-6 pt-6">
    <div className="flex h-11 items-center gap-4 rounded-t-2xl bg-white px-4 text-sm text-blue-400">
      <HomeIcon sx={{ width: 20, height: 20 }} />
      <ArrowRightIcon sx={{ width: 14, height: 14 }} />
      <span className="font-semibold">Clientes</span>
      <ArrowRightIcon sx={{ width: 14, height: 14 }} />
      <span>Registro Nuevo Persona Juridica</span>
    </div>
  </div>
);
