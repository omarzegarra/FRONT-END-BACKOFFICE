import { CUSTOMER_STATUS } from "modules/customer-registration/consts/customer";

interface ButtonStatusProps {
  title: string;
  codeStatus?: string;
}

export const ButtonStatus = ({title, codeStatus}:ButtonStatusProps) => {
  return (
    <div
      className="py-2.5 px-3 rounded-[5px] text-white font-medium text-sm w-max"
      style={{
        backgroundColor: CUSTOMER_STATUS[codeStatus] || "#9E9E9E",
      }}
    >
      {title}
    </div>
  )
}
