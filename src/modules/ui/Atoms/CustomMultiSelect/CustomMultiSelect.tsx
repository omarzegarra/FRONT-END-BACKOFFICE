import { cn } from "@global/utils/mergeClasses";
import { Autocomplete, CircularProgress, TextField, Typography } from "@mui/material";
import { useMemo, useRef, useState } from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

interface Option<D = unknown> {
  value: string;
  label: string;
  data?: D;
}

interface Props<T extends FieldValues, D = unknown> {
  width?: string;
  height?: string;
  options: Option<D>[];
  label?: string;
  name: Path<T>;
  control: Control<T>;
  onSearch?: (value: string) => void;
  loading?: boolean;
  hasInfoMessage?: boolean;
  infoMessage?: string;
  placeholder?: string;
  allOptionLabel?: string;
  showAllOption?: boolean;
  classNameContainer?: React.HTMLAttributes<HTMLDivElement>["className"];
  variant?: "primary" | "secondary";
  disabled?: boolean;
  onChange?: (values: string[]) => void;
}

const ALL_OPTION_VALUE = "__ALL__";

const COLORS = {
  border: "#2F4374",
  text: "#2F4374",
  dropdownBg: "#F7F8FB",
  selectedBg: "#E4EBF6",
  hoverBg: "#EEF3FB",
  divider: "#DFE3EA",
  checkbox: "#2563EB",
  white: "#FFFFFF",
};

export const CustomMultiSelect = <T extends FieldValues, D = unknown>({
  width = "100%",
  height = "50px",
  options,
  label,
  name,
  control,
  loading = false,
  hasInfoMessage = false,
  infoMessage = "",
  placeholder = "",
  allOptionLabel = "Todos",
  showAllOption = true,
  classNameContainer,
  disabled = false,
  onChange,
}: Props<T, D>) => {
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const allOption: Option = useMemo(
    () => ({ value: ALL_OPTION_VALUE, label: allOptionLabel }),
    [allOptionLabel]
  );

  const optionsWithAll: Option<D>[] = useMemo(
    () => showAllOption ? [allOption as Option<D>, ...options] : options,
    [allOption, options, showAllOption]
  );

  return (
    <div className={cn("relative", classNameContainer)} style={{ width }}>
      <Controller
        name={name}
        control={control}
        defaultValue={[] as any}
        render={({ field }) => {
          const selectedValues: string[] = Array.isArray(field.value) ? field.value : [];

          const allSelected =
            options.length > 0 &&
            options.every((option) => selectedValues.includes(option.value));

          const selectedOptions = allSelected
            ? [allOption as Option<D>]
            : options.filter((option) => selectedValues.includes(option.value));

          const summaryText = (() => {
            if (selectedValues.length === 0) return "";
            if (allSelected) return allOptionLabel;
            if (selectedValues.length === 1) {
              return options.find((option) => option.value === selectedValues[0])?.label ?? "";
            }
            return `${selectedValues.length} seleccionados`;
          })();

          const handleChange = (_: unknown, newValue: Option<D>[]) => {
            const hasAll = newValue.some((option) => option.value === ALL_OPTION_VALUE);
            const hadAll = allSelected;

            let newSelected: string[];

            if (hasAll && !hadAll) {
              newSelected = options.map((option) => option.value);
            } else if (!hasAll && hadAll) {
              newSelected = [];
            } else {
              newSelected = newValue
                .filter((option) => option.value !== ALL_OPTION_VALUE)
                .map((option) => option.value);
            }

            field.onChange(newSelected);
            onChange?.(newSelected);
          };

          return (
            <Autocomplete
              multiple
              disableCloseOnSelect
              disabled={disabled}
              options={optionsWithAll}
              value={allSelected ? [allOption as Option<D>] : selectedOptions}
              open={open}
              onOpen={() => setOpen(true)}
              onClose={() => setOpen(false)}
              filterOptions={(opts, { inputValue }) => {
                if (!inputValue || inputValue.length < 2) return opts;
                const lower = inputValue.toLowerCase();
                return opts.filter(
                  (o) => o.value === ALL_OPTION_VALUE || o.label.toLowerCase().includes(lower)
                );
              }}
              isOptionEqualToValue={(option, value) => option.value === value.value}
              getOptionLabel={(option) => option.label}
              noOptionsText="Sin resultados"
              loading={loading}
              filterSelectedOptions={false}
              renderTags={() => null}
              onChange={handleChange}
              sx={{
                width: "100%",
                "& .MuiAutocomplete-endAdornment": { right: "14px" },
                "& .MuiAutocomplete-popupIndicator": { color: COLORS.border },
                "& .MuiAutocomplete-clearIndicator": { color: COLORS.border },
              }}
              slotProps={{
                paper: {
                  elevation: 0,
                  sx: {
                    mt: "6px",
                    border: `1.5px solid ${COLORS.border}`,
                    borderRadius: "10px",
                    backgroundColor: COLORS.dropdownBg,
                    boxShadow: "none",
                    overflow: "hidden",
                  },
                },
                listbox: {
                  sx: {
                    padding: 0,
                    maxHeight: "280px",
                    backgroundColor: COLORS.dropdownBg,
                    "& .MuiAutocomplete-option": {
                      minHeight: "50px",
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                      padding: "14px 18px",
                      fontSize: "15px",
                      fontWeight: 400,
                      color: COLORS.text,
                      borderBottom: `1px solid ${COLORS.divider}`,
                      backgroundColor: "transparent",
                    },
                    "& .MuiAutocomplete-option:last-of-type": { borderBottom: "none" },
                    "& .MuiAutocomplete-option[aria-selected='true']": {
                      backgroundColor: `${COLORS.selectedBg} !important`,
                    },
                    "& .MuiAutocomplete-option.Mui-focused": {
                      backgroundColor: `${COLORS.hoverBg} !important`,
                    },
                    "& .MuiAutocomplete-option[aria-selected='true'].Mui-focused": {
                      backgroundColor: `${COLORS.selectedBg} !important`,
                    },
                  },
                },
              }}
              renderOption={(props, option) => {
                const isAllOption = option.value === ALL_OPTION_VALUE;
                const isChecked = isAllOption
                  ? allSelected
                  : selectedValues.includes(option.value);

                return (
                  <li {...props} key={option.value}>
                    <span
                      style={{
                        width: 18,
                        height: 18,
                        minWidth: 18,
                        borderRadius: 4,
                        border: `2px solid ${isChecked ? COLORS.checkbox : COLORS.border}`,
                        backgroundColor: isChecked ? COLORS.checkbox : "#fff",
                        position: "relative",
                        display: "inline-block",
                        boxSizing: "border-box",
                      }}
                    >
                      {isChecked && (
                        <span
                          style={{
                            position: "absolute",
                            left: 4,
                            top: 1,
                            width: 5,
                            height: 9,
                            border: "solid white",
                            borderWidth: "0 2px 2px 0",
                            transform: "rotate(45deg)",
                          }}
                        />
                      )}
                    </span>
                    <span
                      style={{
                        color: COLORS.text,
                        fontSize: "15px",
                        fontWeight: 400,
                        lineHeight: 1.2,
                      }}
                    >
                      {option.label}
                    </span>
                  </li>
                );
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label={label}
                  placeholder={open ? placeholder : (summaryText || placeholder)}
                  variant="outlined"
                  inputRef={inputRef}
                  InputLabelProps={{
                    ...params.InputLabelProps,
                    shrink: true,
                  }}
                  inputProps={{
                    ...params.inputProps,
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      height,
                      borderRadius: "10px",
                      backgroundColor: COLORS.white,
                      border: `1.5px solid ${COLORS.border}`,
                      paddingLeft: "16px",
                      paddingRight: "42px",
                      paddingTop: "15px",
                      paddingBottom: "10px",
                      alignItems: "center",
                      boxSizing: "border-box",
                      "& fieldset": { border: "none" },
                      "&:hover": { border: `1.5px solid ${COLORS.border}` },
                      "&.Mui-focused": { border: `1.5px solid ${COLORS.border}` },
                      "& input": { padding: "16px 0 6px 0" },
                    },
                    "& .MuiInputLabel-root": {
                      color: COLORS.text,
                      fontSize: "13px",
                      fontWeight: 400,
                      left: "16px",
                      top: "6px",
                      transform: "translate(0, 0) scale(1)",
                      transformOrigin: "top left",
                      pointerEvents: "none",
                    },
                    "& .MuiInputLabel-shrink": {
                      transform: "translate(0, 0) scale(1)",
                    },
                    "& .MuiInputBase-input": {
                      padding: "8px 0 0 0",
                      color: COLORS.text,
                      fontSize: "16px",
                      fontWeight: 400,
                    },
                    "& .MuiInputBase-input::placeholder": {
                      color: COLORS.text,
                      opacity: 1,
                    },
                  }}
                  InputProps={{
                    ...params.InputProps,
                    endAdornment: (
                      <>
                        {loading ? (
                          <CircularProgress size={18} sx={{ color: COLORS.border, mr: 1 }} />
                        ) : null}
                        {params.InputProps.endAdornment}
                      </>
                    ),
                  }}
                />
              )}
            />
          );
        }}
      />

      {hasInfoMessage && (
        <Typography
          component="span"
          sx={{
            position: "absolute",
            left: 0,
            bottom: "-18px",
            fontSize: "12px",
            color: COLORS.text,
            lineHeight: 1,
          }}
        >
          {infoMessage}
        </Typography>
      )}
    </div>
  );
};