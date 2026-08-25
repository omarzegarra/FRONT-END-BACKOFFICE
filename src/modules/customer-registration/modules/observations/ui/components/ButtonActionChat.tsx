import type { JSX } from "react";
import { cn } from "@global/utils/mergeClasses";

interface IButtonActionChatProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  title: string;
  icon: JSX.Element;
}

export const ButtonActionChat = ({
  title,
  icon,
  className,
  ...rest
}: IButtonActionChatProps) => {
  return (
    <button
      {...rest}
      className={cn("bg-transparent border rounded-lg px-4 py-2 text-xs font-medium flex items-center gap-1", className)}
    >
      {icon}
      {title}
    </button>
  );
};
// border-[#12AC59] text-[#12AC59]
