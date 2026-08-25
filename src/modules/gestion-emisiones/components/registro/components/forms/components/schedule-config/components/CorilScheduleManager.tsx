import type { ChangeEventHandler, RefObject } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Grid,
  Tooltip,
  Typography,
} from "@mui/material";

interface Props {
  isEdit: boolean;
  nemonico?: string;
  requiereNuevaPlantilla: boolean;
  cantidadPeriodos: unknown;
  isDownloading: boolean;
  isUploading: boolean;
  archivoNombre: string;
  cuotasCargadas: number;
  tieneError: boolean;
  fileInputRef: RefObject<HTMLInputElement>;
  onDescargarActual: (nemonico: string) => void;
  onDescargarPlantilla: () => void;
  onSeleccionarArchivo: ChangeEventHandler<HTMLInputElement>;
}

export const CorilScheduleManager = ({
  isEdit,
  nemonico,
  requiereNuevaPlantilla,
  cantidadPeriodos,
  isDownloading,
  isUploading,
  archivoNombre,
  cuotasCargadas,
  tieneError,
  fileInputRef,
  onDescargarActual,
  onDescargarPlantilla,
  onSeleccionarArchivo,
}: Props) => (
  <Grid item xs={12}>
    {isEdit && (
      <Box
        sx={{
          backgroundColor: "#EEF4FF",
          border: "1px solid #B2CCFF",
          borderRadius: "8px",
          p: "12px 16px",
          mb: "16px",
        }}
      >
        <Typography sx={{ fontSize: "13px", color: "#14205B" }}>
          Si solo cambias la comisión administrativa, no necesitas subir otro
          Excel: la comisión y su IGV se recalcularán en cada cuota. Para
          cambios de monto, tasa, fecha, moneda, instrumento o cantidad de
          cuotas sí se solicitará una nueva plantilla.
        </Typography>
      </Box>
    )}

    {requiereNuevaPlantilla && (
      <Alert severity="warning" sx={{ mb: "16px" }}>
        Cambiaste datos que afectan las fechas, amortizaciones o intereses del
        cronograma. Descarga y sube una nueva plantilla CORIL para poder
        continuar.
      </Alert>
    )}

    <Box
      sx={{
        border: "1px dashed #D0D5DD",
        borderRadius: "10px",
        p: "20px",
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        gap: "16px",
        alignItems: { md: "center" },
      }}
    >
      {isEdit && nemonico && (
        <Button
          variant="outlined"
          color="secondary"
          onClick={() => onDescargarActual(nemonico)}
          disabled={isDownloading}
          startIcon={isDownloading ? <CircularProgress size={16} /> : null}
        >
          {isDownloading ? "Generando..." : "Descargar datos actuales"}
        </Button>
      )}

      <Button
        variant="outlined"
        onClick={onDescargarPlantilla}
        disabled={
          isDownloading || !cantidadPeriodos || Number(cantidadPeriodos) <= 0
        }
        startIcon={isDownloading ? <CircularProgress size={16} /> : null}
      >
        {isDownloading ? "Generando..." : "Descargar plantilla en blanco"}
      </Button>

      <Button
        variant="contained"
        onClick={() => fileInputRef.current?.click()}
        disabled={isUploading}
        startIcon={
          isUploading ? <CircularProgress size={16} color="inherit" /> : null
        }
      >
        {isUploading ? "Leyendo..." : "Subir plantilla"}
      </Button>

      {tieneError && (
        <Tooltip
          title="El archivo cargado tiene un error. Corrígelo e intenta nuevamente."
          arrow
        >
          <Box
            component="span"
            role="img"
            aria-label="Error en la plantilla cargada"
            sx={{
              width: "30px",
              height: "30px",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
              backgroundColor: "#FEF3F2",
              color: "#D92D20",
              fontSize: "19px",
              fontWeight: 600,
              fontFamily: "Arial, sans-serif",
              lineHeight: 1,
              cursor: "help",
            }}
          >
            !
          </Box>
        </Tooltip>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept=".xlsx"
        hidden
        onChange={onSeleccionarArchivo}
      />

      {archivoNombre && !tieneError && (
        <Typography sx={{ fontSize: "13px", color: "#12B76A" }}>
          ✓ {archivoNombre} — {cuotasCargadas} cuotas cargadas
        </Typography>
      )}
    </Box>
  </Grid>
);
