import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

interface Option {
  value: string
  label: string
}

interface Props<T extends FieldValues> {
  name: Path<T>
  control: Control<T>
  label: string
  options: Option[]
  width?: string
}

const COLORS = {
  border: "#2F4374",
  text: "#2F4374",
  dropdownBg: "#F7F8FB",
  hoverBg: "#EEF3FB",
  divider: "#DFE3EA",
}

export const CustomSelect = <T extends FieldValues>({
  name,
  control,
  label,
  options,
  width = "100%"
}: Props<T>) => {

  return (
    <FormControl
      fullWidth
      sx={{
        width,
        "& .MuiOutlinedInput-root": {
          borderRadius: "14px",
          border: `1.5px solid ${COLORS.border}`,
          height: "56px",
          paddingTop: "20px",
          paddingLeft: "16px",

          "& fieldset": { border: "none" }
        }
      }}
    >

      <InputLabel
        shrink
        sx={{
          color: COLORS.text,
          fontSize: "13px",
          left: "16px",
          top: "6px"
        }}
      >
        {label}
      </InputLabel>

      <Controller
        name={name}
        control={control}
        defaultValue={"" as any}
        render={({ field }) => (

          <Select
            {...field}
            displayEmpty
            sx={{
              color: COLORS.text,
              fontSize: "16px"
            }}
            MenuProps={{
              PaperProps: {
                sx: {
                  borderRadius: "14px",
                  border: `1.5px solid ${COLORS.border}`,
                  marginTop: "6px",
                  backgroundColor: COLORS.dropdownBg
                }
              }
            }}
          >

            {options.map(option => (
              <MenuItem
                key={option.value}
                value={option.value}
                sx={{
                  minHeight: "50px",
                  fontSize: "15px",
                  borderBottom: `1px solid ${COLORS.divider}`,
                  "&:hover": {
                    backgroundColor: COLORS.hoverBg
                  }
                }}
              >
                {option.label}
              </MenuItem>
            ))}

          </Select>

        )}
      />

    </FormControl>
  )
}