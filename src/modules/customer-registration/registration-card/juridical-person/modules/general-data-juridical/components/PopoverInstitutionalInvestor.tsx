import { CustomPopover } from "@ui/Atoms/CustomPopover"

export const PopoverInstitutionalInvestor = () => {
  return (
    <CustomPopover classNameButton="ml-2"
      anchorOrigin={{
        horizontal: "right",
        vertical: "top",
      }}
      transformOrigin={{
        horizontal: "left",
        vertical: "bottom",
      }}
    >
      <p className="text-xs font-normal text-justify mr-6 mt-3">Son inversionistas institucionales las personas que, por su naturaleza, características o conocimientos, comprenden, gestionan y evalúan adecuadamente los riesgos asociados a sus decisiones de inversión.</p>
    </CustomPopover>
  )
}
