import { cn } from "@global/utils/mergeClasses";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

interface Props<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  disabled?: boolean;
  classNameContainer?: string;
}

export const CustomCheckboxRadio = <T extends FieldValues>({
  name,
  control,
  label,
  disabled = false,
  classNameContainer,
}: Props<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <label
          className={cn(
            "flex items-center gap-2 cursor-pointer",
            disabled && "opacity-50 cursor-not-allowed",
            classNameContainer
          )}
        >
          <input
            type="checkbox"
            checked={!!field.value}
            disabled={disabled}
            onChange={(e) => field.onChange(e.target.checked)}
            className="sr-only"
          />
          <span className="w-5 h-5 rounded-full border-2 border-blue-500 flex items-center justify-center">
            {field.value && (
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            )}
          </span>
          <span className="text-sm text-gray-700">{label}</span>
        </label>
      )}
    />
  );
};