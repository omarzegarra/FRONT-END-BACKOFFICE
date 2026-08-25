import { CustomPopover } from "@ui/Atoms/CustomPopover"

export const InvestmentDataPopover = () => {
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
        <p className="text-xs font-medium text-justify">RUT:</p>
        <p className="text-xs font-normal text-justify pr-6">
          El RUT (Registro Único del Titular) es un mecanismo que sirve para identificar y clasificar a los contribuyentes, incluyendo personas naturales, negocios y entidades. Facilita el cumplimiento de las obligaciones tributarias ante la autoridad fiscal.
        </p>
      </CustomPopover>
    )
}
