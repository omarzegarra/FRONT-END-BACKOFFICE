import { STATUS_DATA_TABLE } from "modules/values/consts";

interface Props {
  status: number;
}

export const BoxStatusOperation = ({ status }: Props) => {
  const valueStatus = STATUS_DATA_TABLE.find((item) => item.value === status);

  return (
    <div
      style={{
        backgroundColor: valueStatus?.backgroundColor,
        color: valueStatus?.color,
      }}
      className="py-[5.5px] w-[69%] rounded-[50px] text-center font-normal text-xs"
    >
      {valueStatus?.label || "Sin estado"}
    </div>
  );
};
