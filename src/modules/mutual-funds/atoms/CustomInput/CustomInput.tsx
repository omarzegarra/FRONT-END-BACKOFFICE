import { SanitizedHtml } from "@ui/Atoms/SanitizedHtml/SanitizedHtml";
import { DOC_TYPE_LENGTH } from "@global/constants/validation";
import { cn } from "@global/utils/mergeClasses";
import { formatCurrencyValue } from "@global/utils/numberFormat";
import { CircularProgress, TextField, Tooltip, Typography } from "@mui/material";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

interface Props<T extends FieldValues> {
  width?: string;
  height?: string;
  label?: string;
  name: Path<T>;
  control: Control<T>;
  placeholder?: string;
  disabled?: boolean;
  type?: string;
  errorMessage?: string;
  hasValidation?: boolean;
  isUpperCase?: boolean;
  isToLowerCase?: boolean;
  variant?: "primary" | "secondary";
  backgroundColor?: string;
  isLoading?: boolean;
  onBlur?: () => void;
  classNameContainer?: React.HTMLAttributes<HTMLDivElement>["className"];
  documentParent?: string;
  maxLength?: number;
  infoTooltip?: string;
  currencySymbol?: string;
  maxDecimals?: number;
}

export const CustomInput = <T extends FieldValues>({
  width = "200px",
  height = "50px",
  label,
  name,
  control,
  placeholder,
  disabled = false,
  type = "text",
  errorMessage,
  hasValidation = false,
  isUpperCase = false,
  isToLowerCase = false,
  variant = "primary",
  isLoading = false,
  onBlur,
  backgroundColor = "transparent",
  classNameContainer,
  documentParent,
  maxLength,
  infoTooltip,
  currencySymbol,
  maxDecimals = 2
}: Props<T>) => {
  const formatDisplayValue = (val: any) => {
    if (type !== "number" || val === "" || val === null || val === undefined) return val || "";
    if (typeof val === 'string' && val.includes('.')) return val;
    const num = Number(val);
    if (isNaN(num)) return val;
    const factor = Math.pow(10, maxDecimals);
    return String(Math.round(num * factor) / factor);
  };

  return (
      <div
        className={cn("relative h-fit", classNameContainer, {
          "pb-[15px]": hasValidation,
        })}
      >
        {label && (
          <div className="flex items-center gap-1">
            <Typography
              component="label"
              variant={variant === "primary" ? "primaryLabel" : "secondaryLabel"}
            >
              {label}
            </Typography>

            {infoTooltip && (
              <Tooltip
                arrow
                title={
                  <SanitizedHtml html={infoTooltip} />
                }
              >
                <span className="text-blue-400 text-sm font-bold cursor-pointer border border-blue-400 rounded-full w-4 h-4 flex items-center justify-center">
                  !
                </span>
              </Tooltip>
            )}
          </div>
        )}
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              disabled={disabled || isLoading}
              placeholder={placeholder ? placeholder : ""}
              type="text"
              value={
                isLoading
                  ? ""
                  : currencySymbol && field.value
                  ? formatCurrencyValue(field.value.toString())
                  : formatDisplayValue(field.value)
              }
              onBlur={onBlur}
              error={!!errorMessage}
              onChange={(e) => {
                if (isLoading) return;

                let newValue = e.target.value;

                // 🧩 Si hay símbolo monetario
                if (currencySymbol) {
                  // Elimina todo excepto números y punto decimal
                  const cleanValue = newValue.replace(/[^\d.]/g, "");

                  // Evita más de un punto decimal
                  const parts = cleanValue.split(".");
                  if (parts.length > 2) return;

                  // Limita a dos decimales
                  if (parts[1]?.length > 2) return;

                  // Evita ceros a la izquierda como "0001"
                  const normalized = cleanValue.replace(/^0+(\d)/, "$1");

                  field.onChange(normalized);
                  return;
                }

                // 🔹 comportamiento original
                if (type === "number") {
                  const [intPart = "", decPart = "", ...extra] = newValue.split(".");
                  const isValidNumber =
                    extra.length === 0 &&
                    /^\d*$/.test(intPart) &&
                    /^\d*$/.test(decPart) &&
                    decPart.length <= maxDecimals;
                  if (!isValidNumber) return;
                }

                if (documentParent) {
                  if (
                    DOC_TYPE_LENGTH[documentParent]?.length &&
                    newValue.length > DOC_TYPE_LENGTH[documentParent].length
                  )
                    return;
                  if (
                    DOC_TYPE_LENGTH[documentParent]?.max &&
                    newValue.length > DOC_TYPE_LENGTH[documentParent].max
                  )
                    return;
                }
                if(maxLength && newValue.length > maxLength) return;

                if (isUpperCase) {
                  field.onChange(newValue.toUpperCase());
                } else if (isToLowerCase) {
                  field.onChange(newValue.toLowerCase());
                } else {
                  field.onChange(e.target.value);
                }
              }}
              slotProps={{
                input: {
                  sx:
                    variant === "primary"
                      ? { paddingTop: "18px", paddingBottom: "4px" }
                      : {},
                  inputMode: type === "number" ? "numeric" : "text",
                  startAdornment: currencySymbol ? (
                    <span
                      style={{
                        fontWeight: 600,
                        fontSize: "14px",
                        marginRight: "6px",
                        color: "#555",
                        userSelect: "none",
                      }}
                    >
                      {currencySymbol}
                    </span>
                  ) : undefined,
                },
              }}
              sx={{
                height,
                width,
                "& .MuiInputBase-input": label
                  ? {
                      paddingY: "0",
                      paddingLeft: "15px",
                      fontSize: "14px",
                      fontWeight: "400",
                      height: "100%",
                      cursor: disabled ? "not-allowed" : "auto",
                    }
                  : {
                      fontSize: "14px",
                      fontWeight: "400",
                      cursor: disabled ? "not-allowed" : "auto",
                    },
                "& .MuiOutlinedInput-root": {
                  height: "100%",
                  borderRadius: "10px",
                  backgroundColor: backgroundColor,

                  cursor: disabled ? "not-allowed" : "auto",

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
              }}
            />
          )}
        />
        {isLoading && (
          <div className="absolute top-1/2 right-3 -translate-y-[30%]">
            <CircularProgress size="24px" />
          </div>
        )}

        <span
          className={`absolute left-0 text-red-500 text-xs font-normal -bottom-1.5`}
        >
          {errorMessage && errorMessage}
        </span>
      </div>
  );
};
