import { Box, Button } from "@mui/material";

export interface CuponPaymentComponentOption<T extends string> {
  value: T;
  label: string;
  disabled?: boolean;
}

interface CuponPaymentComponentSwitchProps<T extends string> {
  options: CuponPaymentComponentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  disabled?: boolean;
}

export const CuponPaymentComponentSwitch = <T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  disabled = false,
}: CuponPaymentComponentSwitchProps<T>) => (
  <Box
    role="group"
    aria-label={ariaLabel}
    sx={{
      display: "flex",
      width: "100%",
      gap: 0.5,
      p: 0.5,
      border: "1px solid #EAECF0",
      borderRadius: "12px",
      bgcolor: "#F2F4F7",
    }}
  >
    {options.map((option) => {
      const selected = value === option.value;
      const optionDisabled = disabled || option.disabled;

      return (
        <Button
          key={option.value}
          fullWidth
          disabled={optionDisabled}
          onClick={() => onChange(option.value)}
          aria-pressed={selected}
          sx={{
            minHeight: 40,
            borderRadius: "8px",
            px: 1.25,
            color: optionDisabled
              ? "#98A2B3"
              : selected
                ? "#1164E7"
                : "#667085",
            bgcolor: selected && !optionDisabled ? "#FFFFFF" : "transparent",
            boxShadow:
              selected && !optionDisabled
                ? "0 1px 3px rgba(16, 24, 40, 0.1)"
                : "none",
            fontSize: "13px",
            fontWeight: selected ? 700 : 600,
            lineHeight: 1.2,
            textTransform: "none",
            whiteSpace: "nowrap",
            "&:hover": {
              bgcolor: optionDisabled
                ? "transparent"
                : selected
                  ? "#FFFFFF"
                  : "#E4E7EC",
            },
            "&.Mui-disabled": {
              color: "#98A2B3",
              textDecoration: option.disabled ? "line-through" : "none",
            },
          }}
        >
          {option.label}
        </Button>
      );
    })}
  </Box>
);
