import { CustomPopover } from "@ui/Atoms/CustomPopover";

export const PopoverPep = () => {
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
      <span className="text-sm font-bold text-justify block mb-2">PEP:</span>
      <p className="text-xs font-normal text-justify">
        Personas que hayan cumplido funciones públicas destacadas en los cinco
        (5) últimos años, en el territorio nacional o extranjero y cuyas
        circunstancias financieras puedan ser objeto de interés público.
      </p>
    </CustomPopover>
  );
};
