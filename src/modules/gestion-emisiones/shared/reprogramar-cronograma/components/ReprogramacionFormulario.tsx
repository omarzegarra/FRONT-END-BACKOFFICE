import type { ChangeEvent, RefObject } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Grid,
  Typography,
} from "@mui/material";
import type { Control } from "react-hook-form";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import {
  PERIODICIDADES_PAGO,
  TIPOS_FECHA_PAGO,
} from "modules/gestion-emisiones/constants/emisiones.catalogs";
import type {
  FilaCronogramaCoril,
  FormReprogramacion,
} from "../types/reprogramacion.types";

interface Props {
  control: Control<FormReprogramacion>;
  esCoril: boolean;
  fechaMinima?: string;
  fechaInicioError: string;
  tipoFechaPago: string;
  cantidadPeriodos: string;
  cantidadPeriodosError: string;
  periodoInicioInteres: string;
  periodoInicioInteresError: string;
  archivoNombre: string;
  cronogramaCoril?: FilaCronogramaCoril[];
  formError: string;
  cronogramaCorilError: string;
  errorExcel?: string;
  isSaldoLoading: boolean;
  isDownloading: boolean;
  isUploading: boolean;
  fileInputRef: RefObject<HTMLInputElement>;
  onDescargarPlantilla: () => void;
  onSeleccionarArchivo: (event: ChangeEvent<HTMLInputElement>) => void;
}

const PeriodoInicioInteresField = ({
  control,
  error,
}: {
  control: Control<FormReprogramacion>;
  error: string;
}) => (
  <Grid item xs={12} md={4}>
    <CustomInput
      name="periodoInicioInteres"
      control={control}
      label="Desde qué cuota se calcula el interés"
      placeholder="1"
      type="number"
      width="100%"
      hasValidation={Boolean(error)}
      errorMessage={error}
      errorMessageVariant="stacked"
    />
    {!error && (
      <Typography sx={{ fontSize: "11px", color: "#98A2B3", mt: "4px" }}>
        Las cuotas anteriores conservarán el interés en 0.00.
      </Typography>
    )}
  </Grid>
);

export const ReprogramacionFormulario = ({
  control,
  esCoril,
  fechaMinima,
  fechaInicioError,
  tipoFechaPago,
  cantidadPeriodos,
  cantidadPeriodosError,
  periodoInicioInteres,
  periodoInicioInteresError,
  archivoNombre,
  cronogramaCoril,
  formError,
  cronogramaCorilError,
  errorExcel,
  isSaldoLoading,
  isDownloading,
  isUploading,
  fileInputRef,
  onDescargarPlantilla,
  onSeleccionarArchivo,
}: Props) => (
  <Box
    sx={{
      border: "1px solid #D0D5DD",
      borderRadius: "10px",
      p: "24px",
      mb: "20px",
    }}
  >
    <Typography
      sx={{ color: "#14205B", fontWeight: 700, fontSize: "16px", mb: "20px" }}
    >
      Nueva configuración de fechas
    </Typography>
    <Grid container columnSpacing={3} rowSpacing={{ xs: 5, md: 4 }}>
      <Grid item xs={12} md={4}>
        <CustomDatePicker
          name="nuevaFechaInicio"
          control={control}
          label="Fecha efectiva de reprogramación"
          height="50px"
          width="100%"
          minDate={fechaMinima}
          debugId="fecha-inicio-reprogramacion"
          disabled={isSaldoLoading}
          hasValidation={Boolean(fechaInicioError)}
          errorMessage={fechaInicioError}
          errorMessageVariant="stacked"
        />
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
              hasErrorMessage={false}
            />
          </Grid>
          {tipoFechaPago === "fijo" && (
            <Grid item xs={12} md={4}>
              <CustomInput
                name="diaFijo"
                control={control}
                label="Día fijo"
                placeholder="1 a 31"
                type="number"
                width="100%"
                hasValidation={false}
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
              hasErrorMessage={false}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <CustomInput
              name="cantidadPeriodos"
              control={control}
              label="Cantidad de periodos"
              placeholder="Ej. 4"
              type="number"
              width="100%"
              hasValidation={Boolean(cantidadPeriodosError)}
              errorMessage={cantidadPeriodosError}
              errorMessageVariant="stacked"
            />
          </Grid>
          <PeriodoInicioInteresField
            control={control}
            error={periodoInicioInteresError}
          />
        </>
      )}
      {esCoril && (
        <>
          <Grid item xs={12} md={4}>
            <CustomInput
              name="cantidadPeriodos"
              control={control}
              label="Cantidad de cuotas (para la plantilla)"
              placeholder="Ej. 4"
              type="number"
              width="100%"
              hasValidation={Boolean(cantidadPeriodosError)}
              errorMessage={cantidadPeriodosError}
              errorMessageVariant="stacked"
            />
          </Grid>
          <PeriodoInicioInteresField
            control={control}
            error={periodoInicioInteresError}
          />
          <Grid item xs={12}>
            <Box
              sx={{
                border: "1px dashed #D0D5DD",
                borderRadius: "10px",
                p: "16px",
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                gap: "16px",
                alignItems: { md: "center" },
              }}
            >
              <Button
                variant="outlined"
                onClick={onDescargarPlantilla}
                disabled={
                  isDownloading ||
                  isSaldoLoading ||
                  !cantidadPeriodos ||
                  Number(cantidadPeriodos) <= 0 ||
                  !periodoInicioInteres ||
                  Boolean(periodoInicioInteresError)
                }
                startIcon={
                  isDownloading ? <CircularProgress size={16} /> : null
                }
              >
                {isDownloading ? "Generando..." : "Descargar plantilla"}
              </Button>
              <Button
                variant="contained"
                onClick={() => fileInputRef.current?.click()}
                disabled={
                  isUploading ||
                  isSaldoLoading ||
                  !cantidadPeriodos ||
                  Number(cantidadPeriodos) <= 0 ||
                  !periodoInicioInteres ||
                  Boolean(periodoInicioInteresError)
                }
                startIcon={
                  isUploading ? (
                    <CircularProgress size={16} color="inherit" />
                  ) : null
                }
              >
                {isUploading ? "Leyendo..." : "Subir plantilla"}
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".xlsx"
                hidden
                onChange={onSeleccionarArchivo}
              />
              {archivoNombre && !errorExcel && (
                <Typography sx={{ fontSize: "13px", color: "#12B76A" }}>
                  ✓ {archivoNombre} —{" "}
                  {cronogramaCoril?.filter(
                    (fila) => Number(fila.numeroCuota) > 0,
                  ).length ?? 0}{" "}
                  cuotas cargadas
                </Typography>
              )}
            </Box>
          </Grid>
        </>
      )}
    </Grid>
    {(errorExcel || cronogramaCorilError || formError) && (
      <Alert severity="error" sx={{ fontSize: "13px", mt: "12px" }}>
        {formError || cronogramaCorilError || errorExcel}
      </Alert>
    )}
  </Box>
);
