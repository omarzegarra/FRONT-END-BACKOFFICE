import { TextField } from "@mui/material";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

interface Props<T extends FieldValues> {
    name: Path<T>;
    control: Control<T>;
    width?: string;
    placeholder?: string;
    maxDecimals?: number;
     disabled?: boolean;
}

const formatDisplay = (value: string, maxDecimals: number): string => {
    if (!value) return "";
    if (value.endsWith(".")) return value;
    const clean = value.replace(/[^\d.]/g, "");
    const [integer, decimal] = clean.split(".");
    const formattedInt = integer?.replace(/\B(?=(\d{3})+(?!\d))/g, ",") ?? "";
    return decimal !== undefined? `${formattedInt}.${decimal.slice(0, maxDecimals)}`: formattedInt;
};

export const CurrencyInput = <T extends FieldValues>({
    name,
    control,
    width = "140px",
    placeholder = "0.00",
    maxDecimals = 2,
    disabled = false
}: Props<T>) => (
    <Controller
        name={name}
        control={control}
        render={({ field }) => (
            <TextField
                value={
                    field.value !== undefined && field.value !== null && field.value !== ""
                        ? formatDisplay(String(field.value), maxDecimals)
                        : ""
                }
                placeholder={placeholder}
                onChange={(e) => {
                    const clean = e.target.value.replace(/[^\d.]/g, "");
                    const parts = clean.split(".");
                    if (parts.length > 2) return;
                    if ((parts[1]?.length ?? 0) > maxDecimals) return;
                    const normalized = clean.replace(/^0+(\d)/, "$1");
                    field.onChange(normalized);
                }}
                onBlur={field.onBlur}
                sx={{
                    width,
                    "& .MuiOutlinedInput-root": {
                        height: "50px",
                        borderRadius: "10px",
                        "& fieldset": { borderColor: "blue.400" },
                        "&:hover fieldset": { borderColor: "blue.200" },
                        "&.Mui-focused fieldset": { borderColor: "blue.200" }
                    },
                    "& .MuiInputBase-input": {
                        fontSize: "14px",
                        fontWeight: "400"
                    }
                }}
                disabled={disabled}
            />
        )}
    />
);