import { cn } from "@global/utils/mergeClasses";
import {
  Autocomplete,
  CircularProgress,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import {
  Control,
  Controller,
  FieldValues,
  Path,
  useWatch,
} from "react-hook-form";
import { useDebouncedCallback } from "use-debounce";

interface Option<D = any> {
  value: string;
  label: string;
  data?: D;
}

interface Props<T extends FieldValues, D = any> {
  width?: string;
  height?: string;
  options: D[];
  label?: string;
  name: Path<T>;
  control: Control<T>;
  onSearch?: (value: string) => void;
  loading?: boolean;
  hasErrorMessage?: boolean;
  hasInfoMessage?: boolean;
  infoMessage?: string;
  placeholder?: string;
  classNameContainer?: React.HTMLAttributes<HTMLDivElement>["className"];
  variant?: "primary" | "secondary";
  onSelect?: (data?: D) => void;
  onOptionSelect?: (option?: Option<D>) => void;
  disabled?: boolean;
  errorMessageVariant?: "absolute" | "stacked";
  // El primer argumento incluye `key` desde MUI v5.15+ (Autocomplete ya lo genera internamente,
  // único aun si `option` se repite) — HTMLAttributes no lo declara porque `key` es un prop
  // reservado de React, no un atributo HTML real.
  renderOption?: (
    props: React.HTMLAttributes<HTMLLIElement> & { key?: React.Key },
    option: D,
  ) => React.ReactNode;
  // Ícono (ej. bandera de país) mostrado antes del texto del valor ya seleccionado/precargado —
  // distinto de `renderOption`, que solo afecta las opciones del dropdown, no el input cerrado.
  renderStartAdornment?: (data?: D) => React.ReactNode;
}

export const CustomSearchInput = <T extends FieldValues, D = any>({
  width = "200px",
  height = "50px",
  options,
  label,
  name,
  control,
  onSearch,
  loading,
  hasInfoMessage,
  infoMessage,
  placeholder,
  classNameContainer,
  onOptionSelect,
  onSelect,
  disabled = false,
  variant = "primary",
  hasErrorMessage,
  errorMessageVariant = "absolute",
  renderOption,
  renderStartAdornment,
}: Props<T>) => {
  const [open, setOpen] = useState(false);
  const [selectedData, setSelectedData] = useState<D | undefined>(undefined);

  const watchedValue = useWatch({ control, name });

  useEffect(() => {
    const opt = options.find((o) => o.value === watchedValue);
    setSelectedData(opt ? opt.data : undefined);
    onSelect?.(opt ? opt.data : undefined);
  }, [watchedValue, options, onSelect]);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleDebounce = useDebouncedCallback((value: string) => {
    onSearch && onSearch(value);
  }, 1500);

  const shouldShowErrorBorder = Boolean(hasErrorMessage && infoMessage);
  const isStackedErrorMessage = errorMessageVariant === "stacked";

  return (
    <div
      className={cn(
        isStackedErrorMessage
          ? "flex flex-col gap-1"
          : `relative ${hasInfoMessage ? "pb-[15px]" : ""}`,
        classNameContainer,
      )}
    >
      {label && (
        <Typography
          component="label"
          variant={variant === "primary" ? "primaryLabel" : "secondaryLabel"}
        >
          {label}
        </Typography>
      )}

      <Controller
        name={name}
        control={control}
        render={({ field }) => {
          const currentOption =
            options.find((opt) => opt.value === field.value) ?? null;

          return (
            <Autocomplete
              disabled={disabled}
              sx={{ width, height }}
              value={currentOption}
              open={open}
              onOpen={handleOpen}
              onClose={handleClose}
              isOptionEqualToValue={(option, value) =>
                option.label === value.label
              }
              getOptionLabel={(option) => option.label}
              // Sin esto, MUI usa getOptionLabel(option) como key por default (ver
              // useAutocomplete.js: `key: getOptionKey?.(option) ?? getOptionLabel(option)`) — si
              // `label` viene vacío para alguna opción (ej. un emisor sin nombre en el catálogo),
              // la key sale undefined y React tira "Each child... should have a unique key prop"
              // sin importar que renderOption ya use el key que MUI provee. `value` sí es siempre
              // un string definido (tipo Option.value), a diferencia de label.
              getOptionKey={(option) => option.value}
              options={options}
              loading={loading}
              slotProps={{
                listbox: {
                  sx: {
                    height: "180px",
                    color: "blue.400",
                    fontWeight: "400",
                    fontSize: label !== "" ? "14px" : "16px",
                    paddingY: "0px",
                    borderRadius: "10px",
                    border: "1px solid",
                    borderColor: "blue.200",
                    "& .MuiAutocomplete-option": {
                      paddingY: "12px",
                    },
                  },
                },
                popper: {
                  sx: {
                    "&.MuiPopper-root.MuiAutocomplete-popper.MuiAutocomplete-popperDisablePortal.css-hkhpda-MuiPopper-root-MuiAutocomplete-popper":
                      {
                        inset: "10px auto auto 0px !important",
                      },
                  },
                },
              }}
              onChange={(_, newValue: Option<D> | null) => {
                field.onChange(newValue ? newValue.value : "");
                setSelectedData(newValue ? newValue.data : undefined);
                onSelect?.(newValue ? newValue.data : undefined);
                onOptionSelect?.(newValue ?? undefined);
              }}
              onInputChange={(_, newInputValue, reason) => {
                if (reason === "input") {
                  handleDebounce(newInputValue);
                } else if (reason === "clear") {
                  onSearch?.("");
                }
              }}
              renderOption={renderOption}
              noOptionsText="Sin resultados"
              loadingText={
                <CircularProgress
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  color="inherit"
                  size={20}
                />
              }
              renderInput={(params) => (
                <TextField
                  {...params}
                  sx={{
                    "&.MuiFormControl-root": {
                      height: "100%",
                    },
                    "& .MuiInputBase-root": {
                      height: "100%",
                      paddingTop:
                        label && variant === "primary" ? "18px" : "5px",
                      paddingBottom: "4px",
                      paddingLeft: "15px",
                      border: "1px solid",
                      borderColor: "blue.400",
                      borderRadius: "10px",
                      fontSize: "14px",
                      fontWeight: "400",
                      boxShadow: "none",

                      "&.Mui-focused": {
                        borderColor: shouldShowErrorBorder
                          ? "error.main"
                          : "blue.400",
                        boxShadow: "none",
                      },

                      "&:hover": {
                        borderColor: shouldShowErrorBorder
                          ? "error.main"
                          : "blue.400",
                      },
                    },

                    "& .MuiInputBase-input": {
                      padding: "0 !important",
                    },

                    "& .MuiOutlinedInput-notchedOutline": {
                      display: "none",
                    },
                  }}
                  placeholder={placeholder}
                  slotProps={{
                    input: {
                      ...params.InputProps,
                      startAdornment: renderStartAdornment
                        ? renderStartAdornment(selectedData)
                        : params.InputProps.startAdornment,
                      endAdornment: (
                        <>
                          {loading ? (
                            <CircularProgress color="inherit" size={20} />
                          ) : null}
                          {params.InputProps.endAdornment}
                        </>
                      ),
                    },
                  }}
                />
              )}
            />
          );
        }}
      />

      {(hasInfoMessage || hasErrorMessage) && (
        <span
          className={cn(
            "text-blue-500 text-xs font-normal",
            isStackedErrorMessage
              ? "leading-tight"
              : "absolute -bottom-1.5 left-0",
            hasErrorMessage ? "text-red-500" : "text-blue-400",
          )}
        >
          {infoMessage && infoMessage}
        </span>
      )}
    </div>
  );
};