import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogContent,
  IconButton,
  Typography,
} from "@mui/material";
import { CloseIcon } from "@global/icons/CloseIcon";
import { ReprogramacionFormulario } from "./ReprogramacionFormulario";
import { ReprogramacionResumen } from "./ReprogramacionResumen";
import type { ReprogramarCronogramaProps } from "../types/reprogramacion.types";
import { useReprogramarCronograma } from "../hooks/useReprogramarCronograma";

interface Props {
  open: boolean;
  onClose: () => void;
  model: ReturnType<typeof useReprogramarCronograma>;
  totales: ReprogramarCronogramaProps["totales"];
  saldoInfo: ReprogramarCronogramaProps["saldoInfo"];
  isTotalesLoading: boolean;
  isSaldoLoading: boolean;
  isSubmitting: boolean;
}

export const ReprogramarCronogramaView = ({
  open,
  onClose,
  model,
  totales,
  saldoInfo,
  isTotalesLoading,
  isSaldoLoading,
  isSubmitting,
}: Props) => (
  <Dialog
    open={open}
    onClose={onClose}
    PaperProps={{
      sx: { borderRadius: "16px", p: "24px", width: "900px", maxWidth: "98vw" },
    }}
  >
    <Box sx={{ display: "flex", justifyContent: "space-between", mb: "20px" }}>
      <Typography sx={{ color: "#14205B", fontWeight: 700, fontSize: "22px" }}>
        Cerrar y reprogramar cronograma
      </Typography>
      <IconButton onClick={onClose} sx={{ p: 0 }} aria-label="Cerrar">
        <CloseIcon />
      </IconButton>
    </Box>
    <DialogContent sx={{ p: 0 }}>
      <ReprogramacionResumen
        isLoading={isTotalesLoading}
        simboloAmortizacion={model.simboloAmortizacion}
        simboloComision={model.simboloComision}
        totales={totales}
        saldoInfo={saldoInfo}
      />
      <Alert severity="info" sx={{ mb: "20px", fontSize: "13px" }}>
        El nuevo cronograma se genera sobre el saldo total pendiente de las
        cuotas, incluyendo capital e interés pendiente. Los pagos y la comisión
        pendiente se conservan con su trazabilidad; cualquier interés vencido
        debe regularizarse antes de confirmar.
      </Alert>
      <ReprogramacionFormulario
        control={model.control}
        esCoril={model.esCoril}
        fechaMinima={model.fechaMinima}
        fechaInicioError={model.fechaInicioError}
        tipoFechaPago={model.tipoFechaPago}
        cantidadPeriodos={model.cantidadPeriodos}
        cantidadPeriodosError={model.cantidadPeriodosError}
        periodoInicioInteres={model.periodoInicioInteres}
        periodoInicioInteresError={model.periodoInicioInteresError}
        archivoNombre={model.archivoNombre}
        cronogramaCoril={model.cronogramaCoril}
        formError={model.formError}
        cronogramaCorilError={model.cronogramaCorilError}
        errorExcel={model.errorExcel}
        isSaldoLoading={
          isSaldoLoading ||
          isTotalesLoading ||
          model.isConfiguracionOriginalLoading
        }
        isDownloading={model.isDownloading}
        isUploading={model.isUploading}
        fileInputRef={model.fileInputRef}
        onDescargarPlantilla={model.descargarPlantillaCoril}
        onSeleccionarArchivo={model.seleccionarArchivo}
      />
      <Box
        sx={{
          display: "flex",
          gap: "12px",
          mt: "24px",
          justifyContent: "flex-end",
        }}
      >
        <Button
          variant="outlined"
          onClick={onClose}
          disabled={isSubmitting}
          sx={{
            borderRadius: "10px",
            textTransform: "none",
            fontSize: "16px",
            fontWeight: 600,
            px: "32px",
            height: "44px",
            color: "#1164E7",
            borderColor: "#1164E7",
            "&:hover": { borderColor: "#0D54C4", backgroundColor: "#F2F8FF" },
          }}
        >
          Cancelar
        </Button>
        <Button
          variant="contained"
          type="button"
          onClick={model.handleSubmit(model.confirmar)}
          disabled={
            isSubmitting ||
            isTotalesLoading ||
            isSaldoLoading ||
            model.isConfiguracionOriginalLoading
          }
          sx={{
            borderRadius: "10px",
            textTransform: "none",
            fontSize: "16px",
            fontWeight: 600,
            px: "32px",
            height: "44px",
            backgroundColor: "#D92D20",
            "&.Mui-disabled": { backgroundColor: "#F4B5B1", color: "#FFFFFF" },
            "&:hover": { backgroundColor: "#B42318" },
          }}
        >
          {isSubmitting ? (
            <>
              <CircularProgress size={16} sx={{ color: "white", mr: "8px" }} />
              Reprogramando...
            </>
          ) : (
            "Cerrar y reprogramar"
          )}
        </Button>
      </Box>
    </DialogContent>
  </Dialog>
);
