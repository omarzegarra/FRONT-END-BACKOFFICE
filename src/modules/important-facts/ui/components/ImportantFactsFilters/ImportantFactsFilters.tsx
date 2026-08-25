"use client";

import { Box, Grid, Paper, Stack } from "@mui/material";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { ExcelOutlineIcon } from "@global/icons/ExcelOutlineIcon";
import { useImportantFactsContext } from "../../../provider/ImportantFactsProvider";
import { IImportantFactsFilter, IOption } from "../../../interfaces/important-facts.interface";

interface ImportantFactsFiltersProps {
  form: IImportantFactsFilter;
  setForm: React.Dispatch<React.SetStateAction<IImportantFactsFilter>>;
  optionsAnio: IOption[];
  optionsMes: IOption[];
  optionsEstados: IOption[];
  optionsOferta: IOption[];
  optionsFondos: IOption[];
  loadingFondos?: boolean;
  onSubmit: (currentForm: IImportantFactsFilter) => void | Promise<void>;
  onNuevo: () => void;
  onOfertaChange?: (value: string) => void;
  onExportExcel: () => void | Promise<void>;
  exportingExcel?: boolean;
}

export const ImportantFactsFilters = ({
  form,
  setForm,
  optionsAnio,
  optionsMes,
  optionsEstados,
  optionsOferta,
  optionsFondos,
  loadingFondos = false,
  onSubmit,
  onNuevo,
  onOfertaChange,
  onExportExcel,
  exportingExcel = false,
}: ImportantFactsFiltersProps) => {
  const {
    control,
    setValue,
    reset,
  } = useForm<IImportantFactsFilter>({
    defaultValues: form,
    mode: "onChange",
  });
  const latestFormRef = useRef(form);
  const canFilter = Boolean(form.anio?.trim()) && Boolean(form.mes?.trim());
  const { setSelectedPeriod } = useImportantFactsContext();

  useEffect(() => {
    latestFormRef.current = form;
    reset(form);
  }, [form, reset]);

  const handleChange = (field: keyof IImportantFactsFilter, value: string) => {
    const nextForm = { ...latestFormRef.current, [field]: value };
    latestFormRef.current = nextForm;
    setForm(nextForm);
    setValue(field, value, { shouldDirty: true, shouldTouch: true, shouldValidate: true });
  };

  const handleOfertaChange = (value: string) => {
    handleChange("oferta", value);
    if (onOfertaChange) {
      onOfertaChange(value);
    }
  };

  const allOption = { value: "", label: "Todos" };

  const yearOptions = [
    allOption,
    ...optionsAnio.map((option) => ({
      value: option.codigo,
      label: option.descripcion,
    })),
  ];

  const monthOptions = [
    allOption,
    ...optionsMes.map((option) => ({
      value: option.codigo,
      label: option.descripcion,
    })),
  ];

  const stateOptions = [
    allOption,
    ...optionsEstados.map((option) => ({
      value: option.codigo,
      label: option.descripcion,
    })),
  ];

  const offerOptions = [
    allOption,
    ...optionsOferta.map((option) => ({
      value: option.codigo,
      label: option.descripcion,
    })),
  ];

  const fundOptions = [
    allOption,
    ...optionsFondos.map((option) => ({
      value: option.codigo,
      label: option.descripcion,
    })),
  ];

  return (
    <Box sx={{ bgcolor: "white", p: 0, borderRadius: 1, mb: 2 }}>
      <Paper
        elevation={0}
        sx={{
          p: 2,
          bgcolor: "transparent",
          boxShadow: "none",
        }}
      >
        <Grid container spacing={2} alignItems="end">
          {/* Primera línea - 4 combos en línea */}
          <Grid item xs={12} sm={6} md={3}>
            <CustomSearchInput
              name="anio"
              label="Año"
              control={control}
              options={yearOptions}
              width="100%"
              placeholder="Seleccione"
              onOptionSelect={(option) => handleChange("anio", option?.value ?? "")}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <CustomSearchInput
              name="mes"
              label="Mes"
              control={control}
              options={monthOptions}
              width="100%"
              placeholder="Seleccione"
              onOptionSelect={(option) => handleChange("mes", option?.value ?? "")}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <CustomSearchInput
              name="estado"
              label="Estado"
              control={control}
              options={stateOptions}
              width="100%"
              placeholder="Todos"
              onOptionSelect={(option) => handleChange("estado", option?.value ?? "")}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <CustomSearchInput
              name="oferta"
              label="Oferta"
              control={control}
              options={offerOptions}
              width="100%"
              placeholder="Todos"
              onOptionSelect={(option) => handleOfertaChange(option?.value ?? "")}
            />
          </Grid>

          {/* Segunda línea - Combo de Fondos y Botones */}
          <Grid item xs={12} sm={6} md={3}>
            <CustomSearchInput
              name="codFondo"
              label="Fondo"
              control={control}
              options={fundOptions}
              loading={loadingFondos}
              width="100%"
              placeholder="Todos"
              onOptionSelect={(option) => handleChange("codFondo", option?.value ?? "")}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={9}>
            <Stack
              direction="row"
              spacing={2}
              justifyContent="flex-start"
              alignItems="center"
              sx={{ height: "100%" }}
            >
              <CustomButton
                variant="primary"
                sizes="sm"
                type="button"
                onClick={() => onSubmit(latestFormRef.current)}
                className="h-10"
              >
                Filtrar
              </CustomButton>
              <CustomButton
                variant="outline"
                sizes="sm"
                onClick={() => {
                  setSelectedPeriod(form.anio, form.mes);
                  onNuevo();
                }}
                className="h-10"
                disabled={!canFilter}
              >
                + Nuevo
              </CustomButton>
              <CustomButton
                variant="outline-icon"
                sizes="sm"
                type="button"
                onClick={() => onExportExcel()}
                className="h-10"
                disabled={exportingExcel}
              >
                <ExcelOutlineIcon sx={{ fontSize: 20, color: "currentColor" }} />
                {exportingExcel ? "Descargando..." : "Descargar Excel"}
              </CustomButton>
            </Stack>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};
