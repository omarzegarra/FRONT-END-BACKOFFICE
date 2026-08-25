import { CustomPopover } from "@ui/Atoms/CustomPopover"

export const PopoverIsRequiredUIF = () => {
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
      <p className="text-xs font-normal text-justify mr-6 mt-3">Los sujetos obligados ante la Unidad de Información Financiera (UIF) son personas físicas y jurídicas que deben informar sobre operaciones sospechosas para prevenir el lavado de dinero y otros delitos económicos.</p>
    </CustomPopover>
  )
}
