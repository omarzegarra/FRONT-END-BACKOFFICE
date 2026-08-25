import { CustomPopover } from "@ui/Atoms/CustomPopover";

export const PopoverInstitutionalInvestor = () => {
  return (
    <CustomPopover
      classNameButton="ml-2"
      anchorOrigin={{
        horizontal: "right",
        vertical: "top",
      }}
      transformOrigin={{
        horizontal: "left",
        vertical: "bottom",
      }}
    >
      <span className="text-sm font-bold text-justify block mb-2">
        Inversionista Institucional
      </span>
      <p className="text-xs font-normal text-justify">
        Persona que, por su naturaleza, características o conocimientos,
        comprende, gestiona y evalúa adecuadamente los riesgos asociados a su
        decisión de inversión.
      </p>
    </CustomPopover>
  );
};
