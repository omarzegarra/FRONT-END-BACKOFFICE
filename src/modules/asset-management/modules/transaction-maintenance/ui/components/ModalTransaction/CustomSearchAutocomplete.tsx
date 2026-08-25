import React from "react";
import { Controller } from "react-hook-form";
import {
  Autocomplete,
  TextField,
  CircularProgress,
  Box,
} from "@mui/material";

type Option = { value: string; label: string };

interface Props {
  name: string;
  control: any;
  options: Option[];
  isLoading?: boolean;
  placeholder?: string;
  width?: string;
  label?: string;
}

export const CustomSearchAutocomplete: React.FC<Props> = ({
  name,
  control,
  options,
  isLoading = false,
  placeholder = "Buscar...",
  width = "100%",
  label = "",
}) => {
  const [inputValue, setInputValue] = React.useState("");

  const normalize = (text: string) =>
    text
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

  const filtered = React.useMemo(() => {
    const query = normalize(inputValue);
    return query
      ? options.filter(
          (o) =>
            normalize(o.label).includes(query) ||
            normalize(o.value).includes(query)
        )
      : options.slice(0, 8);
  }, [inputValue, options]);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <Autocomplete
          freeSolo
          options={filtered}
          getOptionLabel={(o) =>
            typeof o === "string" ? o : o.label || o.value
          }
          value={
            options.find((opt) => opt.value === field.value) || null
          }
          onInputChange={(_, newInput) => setInputValue(newInput)}
          onChange={(_, newValue) =>
            field.onChange(
              newValue && typeof newValue !== "string"
                ? newValue.value
                : newValue || ""
            )
          }
          loading={isLoading}
          disablePortal
          clearOnEscape
          sx={{
            width,
            "& .MuiAutocomplete-listbox": {
              maxHeight: 250,
            },
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
              backgroundColor: "white",
              padding: "2px",
            },
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "blue.400",
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "blue.400",
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "blue.400",
            },
          }}
          renderOption={(props, option) => (
            <Box component="li" {...props} key={option.value}>
              {option.label}
            </Box>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              label={label}
              placeholder={placeholder}
              variant="outlined"
              sx={{
                "& .MuiInputBase-root": {
                  height: "50px",
                  fontSize: "14px",
                },
                "& .MuiInputBase-input": {
                  paddingTop: "18px !important",
                  paddingBottom: "4px !important",
                  paddingLeft: "15px !important",
                },
              }}
              InputProps={{
                ...params.InputProps,
                endAdornment: (
                  <>
                    {isLoading && <CircularProgress size={18} />}
                    {params.InputProps.endAdornment}
                  </>
                ),
              }}
            />
          )}
        />
      )}
    />
  );
};
