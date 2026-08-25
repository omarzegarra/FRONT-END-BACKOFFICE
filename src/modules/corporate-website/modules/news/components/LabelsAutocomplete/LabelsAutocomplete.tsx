"use client";

import { useMemo, useCallback, useState } from "react";
import {
  Autocomplete,
  TextField,
  Box,
  Typography,
  createFilterOptions,
} from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { AddCategoryIcon, CloseCategoryIcon } from "@global/icons";
import type { AddNewsFormValues } from "../../interfaces/AddNewsForm";
import {
  getLabels,
  createLabelIfNotExists,
  removeLabel,
  isCustomLabel,
} from "../../services/labels.service";
import { NEWS_LABELS } from "../../constants";

const LABEL_CLASS = "text-sm font-medium text-slate-700 mb-1 ml-1";

const filter = createFilterOptions<string>();

const ADD_PREFIX = "__add__";

interface LabelsAutocompleteProps {
  initialLabels?: readonly string[];
}

export function LabelsAutocomplete({
  initialLabels = NEWS_LABELS,
}: LabelsAutocompleteProps) {
  const { control, setValue } = useFormContext<AddNewsFormValues>();
  const [optionsKey, setOptionsKey] = useState(0);
  const [keepOpen, setKeepOpen] = useState(false);

  const options = useMemo(
    () => getLabels(initialLabels),
    [initialLabels, optionsKey],
  );

  const ensureLabelExists = useCallback(
    (name: string): string => {
      const result = createLabelIfNotExists(name, initialLabels);
      setOptionsKey((k) => k + 1);
      return result;
    },
    [initialLabels],
  );

  const handleRemoveLabel = useCallback(
    (e: React.MouseEvent, label: string) => {
      e.stopPropagation();
      e.preventDefault();
      setKeepOpen(true);
      removeLabel(label, initialLabels);
      setOptionsKey((k) => k + 1);
      setValue("category", "");
    },
    [initialLabels, setValue],
  );

  const processValue = useCallback(
    (item: string): string => {
      if (item.startsWith(ADD_PREFIX)) {
        return ensureLabelExists(item.slice(ADD_PREFIX.length));
      }
      const exists = options.some(
        (opt) => opt.toLowerCase() === item.trim().toLowerCase(),
      );
      return exists ? item : ensureLabelExists(item);
    },
    [ensureLabelExists, options],
  );

  return (
    <Box>
      <Typography component="span" className={LABEL_CLASS} display="block">
        Categoría
      </Typography>
      <Controller
        name="category"
        control={control}
        render={({ field, fieldState: { error } }) => (
          <Autocomplete
            multiple={false}
            clearIcon={
              <CloseCategoryIcon sx={{ fontSize: 18, color: "text.primary" }} />
            }
            open={keepOpen ? true : undefined}
            onClose={() => setKeepOpen(false)}
            value={field.value || null}
            onChange={(_, newValue) => {
              if (newValue == null) {
                field.onChange("");
                return;
              }
              const str = String(newValue);
              if (str.startsWith(ADD_PREFIX)) {
                const created = processValue(str);
                field.onChange(created);
              } else {
                field.onChange(processValue(str));
              }
            }}
            options={options}
            filterOptions={(opts, params) => {
              const filtered = filter(opts, params);
              const { inputValue } = params;
              const trimmed = inputValue.trim();

              if (!trimmed) return filtered;

              const exists = opts.some(
                (opt) => opt.toLowerCase() === trimmed.toLowerCase(),
              );
              if (!exists && trimmed.length > 0) {
                filtered.push(`${ADD_PREFIX}${trimmed}`);
              }

              return filtered;
            }}
            getOptionLabel={(option) => {
              if (typeof option === "string" && option.startsWith(ADD_PREFIX)) {
                return option.slice(ADD_PREFIX.length);
              }
              return option;
            }}
            renderOption={(props, option) => {
              if (typeof option === "string" && option.startsWith(ADD_PREFIX)) {
                const label = option.slice(ADD_PREFIX.length);
                return (
                  <Box
                    component="li"
                    {...props}
                    key={`add-${label}`}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      py: 1.5,
                    }}
                  >
                    <AddCategoryIcon
                      sx={{ fontSize: 18, color: "text.primary" }}
                    />
                    <span>Agregar &quot;{label}&quot;</span>
                  </Box>
                );
              }
              const isCustom = isCustomLabel(option, initialLabels);
              return (
                <Box
                  component="li"
                  {...props}
                  key={option}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                    py: 1.5,
                    pr: 1,
                  }}
                >
                  <span>{option}</span>
                  {isCustom && (
                    <Box
                      component="button"
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleRemoveLabel(e, option);
                      }}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      }}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        p: 0.5,
                        ml: "auto",
                        minWidth: 0,
                        border: "none",
                        borderRadius: 1,
                        bgcolor: "transparent",
                        color: "text.secondary",
                        cursor: "pointer",
                        flexShrink: 0,
                        "&:hover": {
                          bgcolor: "action.hover",
                          color: "error.main",
                        },
                      }}
                      title="Eliminar categoría"
                    >
                      <CloseCategoryIcon
                        sx={{ fontSize: 16, color: "text.primary" }}
                      />
                    </Box>
                  )}
                </Box>
              );
            }}
            freeSolo
            selectOnFocus
            clearOnBlur
            handleHomeEndKeys
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "12px",
                backgroundColor: "white",
                height: "56px",
                "& fieldset": { borderRadius: "12px" },
              },
            }}
            slotProps={{
              popper: {
                modifiers: [
                  {
                    name: "offset",
                    options: { offset: [0, 4] },
                  },
                ],
              },
              paper: {
                sx: { borderRadius: "12px", mt: 1.5 },
              },
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Seleccione una categoría"
                error={!!error}
                helperText={
                  error?.message ||
                  "Selecciona una opción o escribe para crear una nueva categoría."
                }
              />
            )}
          />
        )}
      />
    </Box>
  );
}
