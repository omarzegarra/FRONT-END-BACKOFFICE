import { EyeIcon } from "@global/icons";

interface Props {
  id: number;
  openModal?: () => void;
}

export const ButtonViewStatus = ({id, openModal}:Props) => {
  return (
    <button
      className="bg-blue-400 bg-opacity-25 text-white text-xs font-normal py-3 px-3 flex items-center justify-center rounded-[10px] gap-x-1 hover:bg-opacity-100 transition-all duration-300"
      onClick={openModal}
    >
      Ver
      <EyeIcon
        sx={{
          fontSize: "14px"
        }}
      />
    </button>
  )
}
