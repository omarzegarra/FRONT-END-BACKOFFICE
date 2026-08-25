import { Grid, Typography } from "@mui/material";
import type { Control, FieldErrors } from "react-hook-form";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import {
  PERIODICIDADES_PAGO,
  SISTEMAS_AMORTIZACION,
  TIPOS_FECHA_PAGO,
} from "modules/gestion-emisiones/constants/emisiones.catalogs";

interface Props {
  control: Control<any>;
  errors: FieldErrors<any>;
  esCoril: boolean;
  tipoFechaPago: string;
  aplicaPrecioColocacion: boolean;
  simboloMoneda: string;
}

export const ScheduleFields = ({
  control,
  errors,
  esCoril,
  tipoFechaPago,
  aplicaPrecioColocacion,
  simboloMoneda,
}: Props) => (
  <>
    <Grid item xs={12} md={4}>
      <CustomSelectForms
        name="sistemaAmortizacion"
        control={control}
        label="Sistema de amortización"
        options={SISTEMAS_AMORTIZACION}
        width="100%"
        hasErrorMessage
        errorMessage={errors.sistemaAmortizacion?.message as string}
      />
    </Grid>

    <Grid item xs={12} md={4}>
      <CustomInput
        name="cantidadPeriodos"
        control={control}
        label={
          esCoril
            ? "Cantidad de cuotas (para la plantilla)"
            : "Cantidad de periodos"
        }
        placeholder="0"
        type="number"
        width="100%"
        hasValidation
        errorMessage={errors.cantidadPeriodos?.message as string}
      />
    </Grid>

    <Grid item xs={12} md={4}>
      <CustomInput
        name="periodoInicioInteres"
        control={control}
        label="Desde qué cuota se calcula el interés"
        placeholder="1"
        type="number"
        width="100%"
        hasValidation
        errorMessage={errors.periodoInicioInteres?.message as string}
      />
      {!errors.periodoInicioInteres && (
        <Typography sx={{ fontSize: "11px", color: "#98A2B3", mt: "4px" }}>
          Las cuotas anteriores conservarán el interés en 0.00.
        </Typography>
      )}
    </Grid>

    {!esCoril && (
      <>
        <Grid item xs={12} md={4}>
          <CustomSelectForms
            name="tipoFechaPago"
            control={control}
            label="Tipo de fecha de pago"
            options={TIPOS_FECHA_PAGO}
            width="100%"
            hasErrorMessage
            errorMessage={errors.tipoFechaPago?.message as string}
          />
        </Grid>

        {tipoFechaPago === "fijo" && (
          <Grid item xs={12} md={4}>
            <CustomInput
              name="diaFijo"
              control={control}
              label="Día fijo"
              placeholder="0"
              type="number"
              width="100%"
              hasValidation
              errorMessage={errors.diaFijo?.message as string}
            />
          </Grid>
        )}

        <Grid item xs={12} md={4}>
          <CustomSelectForms
            name="periodicidadPago"
            control={control}
            label="Periodicidad de pago"
            options={PERIODICIDADES_PAGO}
            width="100%"
            hasErrorMessage
            errorMessage={errors.periodicidadPago?.message as string}
          />
        </Grid>

        {aplicaPrecioColocacion && (
          <Grid item xs={12} md={4}>
            <CustomInput
              name="precioColocacion"
              control={control}
              label="Precio de colocación"
              placeholder="0"
              type="number"
              width="100%"
              hasValidation
              errorMessage={errors.precioColocacion?.message as string}
              currencySymbol={simboloMoneda}
            />
            {!errors.precioColocacion && (
              <Typography
                sx={{ fontSize: "11px", color: "#98A2B3", mt: "4px" }}
              >
                Valor sugerido según tasa y plazo. Puedes editarlo.
              </Typography>
            )}
          </Grid>
        )}
      </>
    )}
  </>
);
