import { ExtornoMoneyIcon } from "./ExtornoMoneyIcon";

interface Props {
  onClick: () => void
}

export const RefreshButton = ({ onClick }: Props) => { 
  return (
    <button
      className="rounded-[5px] flex items-center justify-center w-7 h-[34px] bg-blue-200 transition-all duration-300 hover:bg-blue-300"
      onClick={onClick}
    >
      <ExtornoMoneyIcon className="text-[14px] text-white"/>
    </button>
  )
}

