import type { JSX } from "react";
import { cn } from "@global/utils/mergeClasses";
import { CustomCheckbox } from "../CustomCheckbox/CustomCheckbox";
import { forwardRef } from "react";

interface BooleanOptionSelectorProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
  popoverElement?: JSX.Element;
  disabled?: boolean;
}

export const BooleanOptionSelector = forwardRef<
  HTMLDivElement,
  BooleanOptionSelectorProps
>(
  (
    { label, value, onChange, className, popoverElement, disabled },
    ref
  ) => {
    return (
      <div ref={ref} className={cn("space-y-4 text-sm", className)}>
        <div className="flex items-center">
          <p>{label}</p>
          {popoverElement}
        </div>

        <div
          className={cn(
            "flex items-center gap-6 mt-2",
            disabled && "opacity-50 cursor-not-allowed pointer-events-none"
          )}
        >
          <div className="inline-flex items-center gap-2">
            <CustomCheckbox
              checked={value === "1"}
              rounded
              onChange={() => onChange("1")}
              disabled={disabled}
            />
            <span>Sí</span>
          </div>
          <div className="inline-flex items-center gap-2">
            <CustomCheckbox
              checked={value !== "1"}
              rounded
              onChange={() => onChange("0")}
              disabled={disabled}
            />
            <span>No</span>
          </div>
        </div>
      </div>
    );
  }
);

BooleanOptionSelector.displayName = "BooleanOptionSelector";

