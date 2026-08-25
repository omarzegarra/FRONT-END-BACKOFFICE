import { cn } from "@global/utils/mergeClasses";

interface BoxLabelInputProps {
  label: string;
  value: string;
  variant: "white" | "blue";
  spanClassName?: string;
  className?: string;
  valueClassName?: string;
}

export const BoxLabelInput = ({
  label,
  value,
  variant,
  spanClassName,
  className,
  valueClassName,
}: BoxLabelInputProps) => {
  return (
    <div className={cn("flex items-center gap-x-2.5", className)}>
      <span
        className={cn(
          "font-normal block w-1/3 text-sm text-white",
          spanClassName,
          {
            "text-blue-300": variant === "blue",
          }
        )}
      >
        {label}
      </span>
      <div
        className={cn(
          "bg-white text-base text-[#0E1640] font-medium py-2 px-3.5 rounded-[10px] flex-1",
          valueClassName,
          {
            "text-blue-300 border border-blue-300": variant === "blue",
          }
        )}
      >
        {value}
      </div>
    </div>
  );
};
