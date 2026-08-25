import React from "react";
import { Controller } from "react-hook-form";
import {
  Autocomplete,
  TextField,
  CircularProgress,
  createFilterOptions
} from "@mui/material";

type Option = { value: string; label: string };

function normalize(s: string) {
  return (s ?? "")
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

const filter = createFilterOptions<Option>({
  stringify: (opt) => `${opt.value} ${opt.label}`
});

interface Props {
  name: string;
  control: any;
  label?: string;
  options: Option[];
  isLoading?: boolean;
  width?: string;
  disabled?: boolean;
  placeholder?: string;
}

export const CustomSelectForms: React.FC<Props> = ({
  name,
  control,
  label = "",
  options,
  isLoading = false,
  width = "100%",
  disabled = false,
  placeholder = "Escribe para buscar…"
}) => {
  const normalized = React.useMemo(
    () =>
      (options || []).map((o) => ({
        ...o,
        _n: `${normalize(o.value)} ${normalize(o.label)}`
      })),
    [options]
  );

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const selected =
          options.find((opt) => String(opt.value) === String(field.value)) ||
          null;

        return (
          <Autocomplete
            openOnFocus
            disablePortal
            options={options}
            value={selected}
            getOptionLabel={(opt) => opt?.label ?? ""}
            filterOptions={(opts, params) => {
              const q = normalize(params.inputValue);
              if (!q) return opts;
              return opts.filter((o, i) => normalized[i]._n.includes(q));
            }}
            onChange={(_, newValue) =>
              field.onChange(newValue ? newValue.value : "")
            }
            renderOption={(props, option) => (
              <li {...props} key={`${option.value}-${option.label}`}>
                <span style={{ fontVariantNumeric: "tabular-nums" }}>
                  <strong>{option.value}</strong>
                  {option.label ? ` — ${option.label}` : ""}
                </span>
              </li>
            )}
            sx={{ width }}
            disabled={disabled}
            loading={isLoading}
            renderInput={(params) => (
              <TextField
                {...params}
                label={label}
                placeholder={placeholder}
                size="small"
                variant="outlined"
                InputProps={{
                  ...params.InputProps,
                  endAdornment: (
                    <>
                      {isLoading ? <CircularProgress size={18} /> : null}
                      {params.InputProps.endAdornment}
                    </>
                  )
                }}
              />
            )}
          />
        );
      }}
    />
  );
};
