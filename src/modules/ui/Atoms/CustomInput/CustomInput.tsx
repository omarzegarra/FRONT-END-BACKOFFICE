import { SanitizedHtml } from "@ui/Atoms/SanitizedHtml/SanitizedHtml";
import { DOC_TYPE_LENGTH } from "@global/constants/validation";
import { cn } from "@global/utils/mergeClasses";
import { formatCurrencyValue } from "@global/utils/numberFormat";
import {
  CircularProgress,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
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
  prefix?: string;
  errorMessageVariant?: "absolute" | "stacked";
  labelClassName?: string;
  onlyDigits?: boolean;
  // Por default (false) un input type="number" solo admite hasta 2 decimales al tipear. Pasar
  // true para no imponer ningún tope de decimales — pensado para campos donde redondear/truncar
  // sería una decisión de negocio incorrecta (ej. Precio en Editar orden, donde el backend/AS400
  // no exige 2 decimales y no hay que perder la precisión real del dato).
  unlimitedDecimals?: boolean;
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
  prefix,
  errorMessageVariant = "absolute",
  labelClassName,
  onlyDigits = false,
  unlimitedDecimals = false,
}: Props<T>) => {
  const shouldShowErrorBorder = Boolean(hasValidation && errorMessage);
  const isStackedErrorMessage = errorMessageVariant === "stacked";

  return (
    <div
      className={cn(classNameContainer, "relative h-fit", {
        "pb-[0px]": hasValidation && !isStackedErrorMessage,
      })}
    >
      {label && (
        <div className="flex items-center gap-1">
          <Typography
            component="label"
            variant={variant === "primary" ? "primaryLabel" : "secondaryLabel"}
            className={cn(labelClassName)}
          >
            {label}
          </Typography>

          {infoTooltip && (
            <Tooltip arrow title={<SanitizedHtml html={infoTooltip} />}>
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
            onBlur={onBlur ?? field.onBlur}
            disabled={disabled || isLoading}
            placeholder={placeholder ? placeholder : ""}
            type="text"
            value={
              isLoading
                ? ""
                : currencySymbol &&
                    field.value !== undefined &&
                    field.value !== null &&
                    field.value !== ""
                  ? formatCurrencyValue(field.value.toString())
                  : field.value !== undefined && field.value !== null
                    ? field.value
                    : ""
            }
            error={!!errorMessage}
            onChange={(e) => {
              if (isLoading) return;

              let newValue = e.target.value;

              if (onlyDigits) {
                newValue = newValue.replace(/\D/g, "");
              }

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
              const decimalsPattern = unlimitedDecimals
                ? /^\d*\.?\d*$/
                : /^\d*\.?\d{0,2}$/;
              if (type === "number" && !decimalsPattern.test(newValue))
                return;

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
              if (maxLength && newValue.length > maxLength) return;

              if (isUpperCase) {
                field.onChange(newValue.toUpperCase());
              } else if (isToLowerCase) {
                field.onChange(newValue.toLowerCase());
              } else {
                field.onChange(newValue);
              }
            }}
            slotProps={{
              input: {
                sx:
                  variant === "primary"
                    ? { paddingTop: "18px", paddingBottom: "4px" }
                    : {},
                inputMode: type === "number" || onlyDigits ? "numeric" : "text",
                startAdornment:
                  currencySymbol || prefix ? (
                    <span
                      style={{
                        fontWeight: 600,
                        fontSize: "14px",
                        marginRight: "6px",
                        color: "#555",
                        userSelect: "none",
                      }}
                    >
                      {currencySymbol || prefix}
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
                  borderColor: shouldShowErrorBorder
                    ? "error.main"
                    : "blue.400",
                },
                "&:hover fieldset": {
                  borderColor: shouldShowErrorBorder
                    ? "error.main"
                    : "blue.200",
                },
                "&.Mui-focused fieldset": {
                  borderColor: shouldShowErrorBorder
                    ? "error.main"
                    : "blue.200",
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

      {errorMessage && (
        <span
          className={cn(
            "text-red-500 text-xs font-normal",
            isStackedErrorMessage
              ? "block mt-1 leading-tight"
              : "absolute left-0 -bottom-4",
          )}
        >
          {errorMessage}
        </span>
      )}
    </div>
  );
};
