import type { JSX } from "react";
import {
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
} from "@mui/material";
import { cn } from "@global/utils/mergeClasses";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

interface Option {
  value: string;
  label: string;
  disabled?: boolean;
}

interface RadioGroupFormProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  options: Option[];
  label: string;
  popoverElement?: JSX.Element;
  errorMessage?: string;
  errorMessageVariant?: "absolute" | "stacked";
  disabled?: boolean;
}

export const RadioGroupForm = <T extends FieldValues>({
  control,
  name,
  options,
  label,
  popoverElement,
  errorMessage,
  errorMessageVariant = "absolute",
  disabled = false,
}: RadioGroupFormProps<T>) => {
  const hasError = Boolean(errorMessage);
  const isStackedErrorMessage = errorMessageVariant === "stacked";

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <FormControl
          className={cn(
            isStackedErrorMessage ? "flex flex-col gap-1" : "relative",
            {
              "pb-[15px]": hasError && !isStackedErrorMessage,
            },
          )}
        >
          <FormLabel
            id="demo-radio-buttons-group-label "
            className={cn(
              "pb-[7px] text-sm font-normal",
              hasError ? "text-red-500" : "text-blue-400",
            )}
          >
            {label}
            {popoverElement}
          </FormLabel>
          <RadioGroup
            aria-labelledby="demo-radio-buttons-group-label"
            defaultValue="female"
            {...field}
            row
          >
            {options.map((option) => (
              <FormControlLabel
                key={option.value}
                value={option.value}
                disabled={disabled || option.disabled}
                control={
                  <Radio
                    sx={{
                      color: "#707CA4",
                      "&.Mui-checked": { color: "#12AC59" },
                    }}
                  />
                }
                label={option.label}
                sx={{
                  "& .MuiFormControlLabel-label": {
                    color: "#1E293B",
                  },
                }}
              />
            ))}
          </RadioGroup>
          {hasError && (
            <span
              className={cn(
                "text-red-500 text-xs font-normal",
                isStackedErrorMessage
                  ? "leading-tight"
                  : "absolute -bottom-3 left-0",
              )}
            >
              {errorMessage}
            </span>
          )}
        </FormControl>
      )}
    />
  );
};
