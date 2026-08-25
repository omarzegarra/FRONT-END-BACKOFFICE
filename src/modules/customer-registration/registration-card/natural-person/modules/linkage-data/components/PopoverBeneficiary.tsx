import { CustomPopover } from "@ui/Atoms/CustomPopover";

export const PopoverBeneficiary = () => {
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
      <p className="text-xs font-normal text-justify">Se refiere a:</p>
      <p className="text-xs font-normal text-justify pr-6">i. La(s) persona(s) natural(es) en cuyo nombre se realiza una transacción y/o;</p>
      <p className="text-xs font-normal text-justify pr-6">
        ii. La(s) persona(s) natural(es) que poseen o ejerce(n) el control efectivo final sobre un cliente, persona jurídica o cualquier otro tipo de estructura jurídica a favor de la cual se realiza una transacción u operación.
      </p>
    </CustomPopover>
  );
};