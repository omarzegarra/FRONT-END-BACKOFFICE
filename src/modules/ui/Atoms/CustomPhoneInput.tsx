import {
  Control,
  Controller,
  FieldValues,
  Path,
} from "react-hook-form";
import { cn } from "@global/utils/mergeClasses";
import "react-phone-number-input/style.css";
import PhoneInput from "react-phone-number-input";

interface CustomPhoneInputProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  label: string;
  errorMessage?: string;
  hasValidation?: boolean;
  errorMessageVariant?: "absolute" | "stacked";
}

export const CustomPhoneInput = <T extends FieldValues>({
  control,
  label,
  name,
  errorMessage,
  hasValidation = true,
  errorMessageVariant = "absolute",
}: CustomPhoneInputProps<T>) => {
  const isStackedErrorMessage = errorMessageVariant === "stacked";

  return (
    <div
      className={cn(
        isStackedErrorMessage ? "flex flex-col gap-1" : "relative flex flex-col",
        {
          "pb-[15px]": hasValidation && !isStackedErrorMessage,
        },
      )}
    >
      <h4 className="pb-[7px] text-xs font-normal text-blue-400">{label}</h4>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <PhoneInput
            {...field}
            defaultCountry="PE"
            international
            className={`h-[50px] px-3 py-[14px] rounded-[10px] border ${errorMessage ? "border-red-500" : "border-black"}`}
          />
        )}
      />
      <span
        className={cn(
          "text-red-500 text-xs font-normal",
          isStackedErrorMessage
            ? "leading-tight"
            : "absolute -bottom-1.5 left-0",
        )}
      >
        {errorMessage && errorMessage}
      </span>
    </div>
  );
};
