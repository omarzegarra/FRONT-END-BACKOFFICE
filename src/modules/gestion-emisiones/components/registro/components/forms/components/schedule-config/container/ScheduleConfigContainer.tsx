"use client";

import { Box, Grid, Typography } from "@mui/material";
import { CorilScheduleManager } from "../components/CorilScheduleManager";
import { ScheduleFields } from "../components/ScheduleFields";
import { useScheduleConfig } from "../hooks/useScheduleConfig";
import type { ScheduleConfigContainerProps } from "../types/scheduleConfig.types";

export const ScheduleConfigContainer = ({
  control,
  isEdit,
  nemonico,
  initialData,
}: ScheduleConfigContainerProps) => {
  const model = useScheduleConfig({ isEdit, nemonico, initialData });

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
        sx={{ color: "#14205B", fontWeight: 700, fontSize: "16px", mb: "24px" }}
      >
        Configuración del cronograma
      </Typography>

      <Grid container columnSpacing={3} rowSpacing={{ xs: 5, md: 4 }}>
        <ScheduleFields
          control={control}
          errors={model.errors}
          esCoril={model.esCoril}
          tipoFechaPago={model.tipoFechaPago}
          aplicaPrecioColocacion={model.aplicaPrecioColocacion}
          simboloMoneda={model.simboloMoneda}
        />

        {model.esCoril && (
          <CorilScheduleManager
            isEdit={model.isEdit}
            nemonico={model.nemonico}
            requiereNuevaPlantilla={model.requiereNuevaPlantilla}
            cantidadPeriodos={model.cantidadPeriodos}
            isDownloading={model.isDownloading}
            isUploading={model.isUploading}
            archivoNombre={model.archivoNombre}
            cuotasCargadas={model.cronogramaCorilCuotas}
            tieneError={Boolean(
              model.errors.cronogramaCoril || model.errorExcel,
            )}
            fileInputRef={model.fileInputRef}
            onDescargarActual={model.descargarPlantillaActual}
            onDescargarPlantilla={model.descargarPlantilla}
            onSeleccionarArchivo={model.seleccionarArchivo}
          />
        )}
      </Grid>
    </Box>
  );
};
