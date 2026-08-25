"use client";
import { useEffect, useState } from "react";
import { Box, Typography, Grid, TextField } from "@mui/material";
import { Control, useFormContext } from "react-hook-form";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import {
  MONEDAS,
  TIPOS_TASA,
} from "modules/gestion-emisiones/constants/emisiones.catalogs";
import { useEmisoresQuery } from "modules/gestion-emisiones/hooks/queries/useEmisoresQuery";
import { SearchableSelect } from "modules/gestion-emisiones/shared/SearchableSelect";
import { useTiposInstrumentosQuery } from "modules/gestion-emisiones/hooks/queries/useTiposInstrumentosQuery";
import { obtenerSimboloMoneda } from "modules/gestion-emisiones/utils/emisiones.utils";

interface Props {
  control: Control<any>;
  isEdit?: boolean;
  codsubg?: string;
  isPatrimonioLoading?: boolean;
}

export const GeneralDataSection = ({
  control,
  isEdit = false,
  codsubg,
  isPatrimonioLoading = false,
}: Props) => {
  const {
    formState: { errors },
    watch,
    setValue,
    setError,
    clearErrors,
  } = useFormContext();
  const [searchEmisor, setSearchEmisor] = useState("");
  const emisorValue = watch("emisor");
  const { data: emisores = [], isFetching: isFetchingEmisores } =
    useEmisoresQuery(searchEmisor, emisorValue);

  const { data: tiposInstrumentos = [], isLoading: isLoadingTipoInstrumentos } =
    useTiposInstrumentosQuery("");

  const [selectedEmisor, setSelectedEmisor] = useState("");

  const emisorWatch = watch("emisor");
  const cantidadValores = watch("cantidadValores");
  const valorNominal = watch("valorNominal");
  const tipoMonedaValue = watch("tipoMoneda");
  const simboloMoneda = obtenerSimboloMoneda(tipoMonedaValue);

  useEffect(() => {
    if (emisorWatch && (!selectedEmisor || selectedEmisor !== emisorWatch)) {
      setSelectedEmisor(emisorWatch);
    }
  }, [emisorWatch, selectedEmisor, emisores.length]);

  useEffect(() => {
    if (cantidadValores && valorNominal) {
      const total = Number(cantidadValores) * Number(valorNominal);
      setValue("totalEmision", total);
    } else {
      setValue("totalEmision", "");
    }
  }, [cantidadValores, valorNominal, setValue]);

  useEffect(() => {
    if (!isEdit && codsubg) {
      const targetValue = `P${codsubg}`;
      setValue("emisor", targetValue, {
        shouldValidate: true,
        shouldDirty: true,
      });
      setSelectedEmisor(targetValue);
    }
  }, [isEdit, codsubg, setValue]);

  const isEmisorLocked = !!codsubg;

  const emisorMatch = emisores.find(
    (e: any) => e.value === selectedEmisor,
  ) as any;
  const emisorNotExists = emisorMatch?.notExists;

  useEffect(() => {
    if (isFetchingEmisores) {
      clearErrors("emisor");
      return;
    }
    if (emisorNotExists) {
      setError("emisor", {
        type: "manual",
        message: `El emisor ${selectedEmisor} no existe en la base de datos.`,
      });
    } else {
      clearErrors("emisor");
    }
  }, [
    emisorNotExists,
    selectedEmisor,
    isFetchingEmisores,
    setError,
    clearErrors,
  ]);

  return (
    <Box
      sx={{
        backgroundColor: "transparent",
        border: "1px solid #D0D5DD",
        borderRadius: "10px",
        p: "24px",
        mb: "24px",
      }}
    >
      <Typography
        sx={{
          color: "#14205B",
          fontWeight: 700,
          fontSize: "16px",
          mb: "24px",
        }}
      >
        Datos generales
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <CustomSelectForms
            name="tipoMoneda"
            control={control}
            label="Tipo de moneda"
            options={MONEDAS}
            width="100%"
            hasErrorMessage={true}
            errorMessage={errors.tipoMoneda?.message as string}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          {isEmisorLocked || isPatrimonioLoading ? (
            <TextField
              disabled
              value={
                isPatrimonioLoading || isFetchingEmisores || !selectedEmisor
                  ? "Cargando emisor..."
                  : selectedEmisor
              }
              placeholder="Emisor"
              fullWidth
              variant="outlined"
              label="Emisor"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                  backgroundColor: "#F9FAFB",
                  height: "56px",
                  fontSize: "14px",
                  "& fieldset": { borderColor: "#D0D5DD" },
                },
                "& .MuiInputBase-input.Mui-disabled": {
                  WebkitTextFillColor: selectedEmisor ? "#1D2939" : "#98A2B3",
                  fontSize: "14px",
                },
              }}
            />
          ) : (
            <SearchableSelect
              options={emisores}
              value={selectedEmisor}
              onChange={(val) => {
                setSelectedEmisor(val);
                setValue("emisor", val);
              }}
              onSearch={setSearchEmisor}
              placeholder="Busca un emisor"
              isLoading={isFetchingEmisores}
              disabled={isEdit}
              getOptionLabel={(option) => option.value}
            />
          )}
          {errors.emisor && (
            <Typography sx={{ fontSize: "12px", color: "#d32f2f", mt: "4px" }}>
              {errors.emisor.message as string}
            </Typography>
          )}
        </Grid>
        <Grid item xs={12} md={4}>
          <CustomSelectForms
            name="tipoInstrumento"
            control={control}
            label="Tipo de instrumento"
            options={tiposInstrumentos}
            width="100%"
            hasErrorMessage={true}
            errorMessage={errors.tipoInstrumento?.message as string}
            disabled={isLoadingTipoInstrumentos}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <CustomInput
            name="cantidadValores"
            control={control}
            label="Cantidad de valores"
            placeholder="0"
            type="number"
            width="100%"
            hasValidation={true}
            errorMessage={errors.cantidadValores?.message as string}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <CustomInput
            name="valorNominal"
            control={control}
            label="Valor nominal"
            placeholder="0"
            type="number"
            width="100%"
            hasValidation={true}
            errorMessage={errors.valorNominal?.message as string}
            currencySymbol={simboloMoneda}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <CustomInput
            name="totalEmision"
            control={control}
            label="Total de emisión"
            placeholder="0"
            type="number"
            width="100%"
            hasValidation={true}
            errorMessage={errors.totalEmision?.message as string}
            disabled={true}
            currencySymbol={simboloMoneda}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <CustomSelectForms
            name="tipoTasa"
            control={control}
            label="Tipo de tasa"
            options={TIPOS_TASA}
            width="100%"
            hasErrorMessage={true}
            errorMessage={errors.tipoTasa?.message as string}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <CustomInput
            name="porcentajeTasa"
            control={control}
            label="Porcentaje de la tasa"
            placeholder="0%"
            type="number"
            width="100%"
            hasValidation={true}
            errorMessage={errors.porcentajeTasa?.message as string}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <CustomDatePicker
            name="fechaEmision"
            control={control}
            label="Fecha de emisión"
            width="100%"
            hasValidation={true}
            errorMessage={errors.fechaEmision?.message as string}
          />
        </Grid>
      </Grid>
    </Box>
  );
};
