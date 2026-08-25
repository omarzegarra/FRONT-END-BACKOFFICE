import { TextField, Typography } from "@mui/material";
import { useRef } from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

export interface SegmentedField<T extends FieldValues> {
  name: Path<T>;
  label: string;
  placeholder?: string;
  maxLength: number;
}

interface SegmentedCodeInputProps<T extends FieldValues> {
  control: Control<T>;
  fields: SegmentedField<T>[];
  variant?: "primary" | "secondary";
  enableAutoJump?: boolean;
  disabled?: boolean;
}

export const SegmentedCodeInput = <T extends FieldValues>({
  control,
  fields,
  variant = "secondary",
  enableAutoJump = true,
  disabled = false,
}: SegmentedCodeInputProps<T>) => {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 w-full">
      {fields.map((field, index) => (
        <div
          key={field.name}
          className="flex flex-col gap-1 min-w-[90px]"
        >
          <Typography
            component="label"
            variant={variant === "primary" ? "primaryLabel" : "secondaryLabel"}
            className="whitespace-nowrap"
          >
            {field.label}
          </Typography>

          <Controller
            name={field.name}
            control={control}
            render={({ field: rhfField }) => (
              <TextField
                {...rhfField}
                inputRef={(el) => (inputRefs.current[index] = el)}
                disabled={disabled}
                placeholder={field.placeholder}
                inputMode="numeric"

                /* 🔙 RETROCESO OTP */
                onKeyDown={(e) => {
                  if (
                    e.key === "Backspace" &&
                    !rhfField.value &&
                    index > 0
                  ) {
                    e.preventDefault();
                    inputRefs.current[index - 1]?.focus();
                  }
                }}

                /* ➡️ AVANCE OTP */
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "");
                  if (value.length > field.maxLength) return;

                  rhfField.onChange(value);

                  if (
                    enableAutoJump &&
                    value.length === field.maxLength
                  ) {
                    inputRefs.current[index + 1]?.focus();
                  }
                }}

                sx={{
                  height: "50px",
                  width: "100%",
                  "& .MuiOutlinedInput-root": {
                    height: "100%",
                    borderRadius: "10px",
                    "& fieldset": {
                      borderColor: "blue.400",
                    },
                    "&:hover fieldset": {
                      borderColor: "blue.200",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "blue.200",
                    },
                  },
                  "& .MuiInputBase-input": {
                    fontSize: "14px",
                    paddingLeft: "15px",
                    fontWeight: "400",
                  },
                }}
              />
            )}
          />
        </div>
      ))}
    </div>
  );
};