"use client";
import { Box, Typography, Grid, FormControlLabel, Switch } from "@mui/material";
import { Control, useFormContext } from "react-hook-form";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { MONEDAS } from "modules/gestion-emisiones/constants/emisiones.catalogs";
import { obtenerSimboloMoneda } from "modules/gestion-emisiones/utils/emisiones.utils";

interface Props {
  control: Control<any>;
}

export const CommissionDataSection = ({ control }: Props) => {
  const {
    formState: { errors },
    watch,
    setValue,
  } = useFormContext();

  const usaComisionAdministrativa = watch("usaComisionAdministrativa");
  const tipoMonedaComisionValue = watch("tipoMonedaComision");
  const simboloMonedaComision = obtenerSimboloMoneda(tipoMonedaComisionValue);

  const handleSwitchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const habilitada = event.target.checked;
    setValue("usaComisionAdministrativa", habilitada, {
      shouldDirty: true,
      shouldValidate: true,
    });
    if (!habilitada) {
      setValue("tipoMonedaComision", "", {
        shouldDirty: true,
        shouldValidate: true,
      });
      setValue("comisionAdministracion", "", {
        shouldDirty: true,
        shouldValidate: true,
      });
    }
  };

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
        Datos de la comisión
      </Typography>
      <FormControlLabel
        sx={{ mb: "16px" }}
        control={
          <Switch
            checked={Boolean(usaComisionAdministrativa)}
            onChange={handleSwitchChange}
            color="primary"
          />
        }
        label={
          usaComisionAdministrativa
            ? "Aplicar comisión administrativa por cuota"
            : "No aplicar comisión administrativa"
        }
      />
      {!usaComisionAdministrativa && (
        <Typography sx={{ fontSize: "13px", color: "#667085", mb: "16px" }}>
          El cronograma se registrará sin comisión ni IGV; estas columnas no se
          mostrarán en la consulta.
        </Typography>
      )}
      {usaComisionAdministrativa && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <CustomSelectForms
              name="tipoMonedaComision"
              control={control}
              label="Tipo de moneda"
              options={MONEDAS}
              width="100%"
              hasErrorMessage={true}
              errorMessage={errors.tipoMonedaComision?.message as string}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <CustomInput
              name="comisionAdministracion"
              control={control}
              label="Comisión de administración"
              placeholder="0"
              type="number"
              width="100%"
              hasValidation={true}
              errorMessage={errors.comisionAdministracion?.message as string}
              currencySymbol={simboloMonedaComision}
            />
          </Grid>
        </Grid>
      )}
    </Box>
  );
};
