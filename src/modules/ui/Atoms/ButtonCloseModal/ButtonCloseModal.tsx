import { CloseTransparentIcon } from "@global/icons";
import { cn } from "@global/utils/mergeClasses";

interface Props {
  onClose: VoidFunction;
  width?: string;
  height?: string;
  className?: string;
}

export const ButtonCloseModal = ({onClose, width="32px", height="32px", className}:Props) => {
  return (
    <button
      onClick={onClose}
      style={{ width, height }}
      className={cn("flex items-center justify-center rounded-full border border-[#D0D5DD] bg-transparent top-5 right-5 absolute hover:bg-[#F9FAFB] transition-colors duration-200 cursor-pointer z-10", className)}
    >
      <CloseTransparentIcon sx={{ color: "#14205B", fontSize: "14px" }} />
    </button>
  );
};
