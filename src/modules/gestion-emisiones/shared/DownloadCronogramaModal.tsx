"use client";
import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  IconButton,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  Typography,
  CircularProgress,
} from "@mui/material";
import { CloseIcon } from "@global/icons/CloseIcon";
import { ExcelIcon } from "@global/icons/ExcelIcon";
import { PdfIcon } from "@global/icons/PdfIcon";
import {
  exportarCronogramaExcel,
  exportarCronogramaPDF,
} from "modules/gestion-emisiones/services/cronograma.service";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { CronogramaVersion } from "modules/gestion-emisiones/types/cronograma.types";
import { reportGestionEmisionesError } from "modules/gestion-emisiones/utils/requestError.utils";

interface Props {
  open: boolean;
  onClose: () => void;
  nemonico: string;
  flagReprogramado: string;
  usuario: string;
  vistaInversionista?: boolean;
  versionSeleccionada?: number;
  versiones?: CronogramaVersion[];
  ccli01?: string;
  cantidadValoresInversionista?: number;
}

type Formato = "excel" | "pdf";
type ContenidoReporte =
  | "completo"
  | "seleccionado"
  | "original"
  | "reprogramado";

export const DownloadCronogramaModal = ({
  open,
  onClose,
  nemonico,
  flagReprogramado,
  usuario,
  vistaInversionista = false,
  versionSeleccionada,
  versiones = [],
  ccli01,
  cantidadValoresInversionista,
}: Props) => {
  const esReprogramado = flagReprogramado === "1";
  const [formato, setFormato] = useState<Formato>("excel");
  const [contenidoReporte, setContenidoReporte] =
    useState<ContenidoReporte>("completo");
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    if (!open) return;

    if (versiones.length > 1) {
      setContenidoReporte("completo");
    } else if (versionSeleccionada !== undefined) {
      setContenidoReporte("seleccionado");
    }
  }, [open, versionSeleccionada, versiones.length]);

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, "");
      const esCronogramaOriginal = versionSeleccionada === 0;
      const versionExiste = versiones.some(
        (version) => version.version === versionSeleccionada,
      );
      const tipoSolicitud =
        contenidoReporte === "seleccionado" && esCronogramaOriginal
          ? "original"
          : contenidoReporte === "seleccionado" && versionExiste
            ? `version-${versionSeleccionada}`
            : contenidoReporte;
      const tipoLabel =
        tipoSolicitud === "completo"
          ? "completo"
          : tipoSolicitud === "original" || versionSeleccionada === 0
            ? "original"
            : tipoSolicitud === "reprogramado"
              ? "reprogramado"
              : `reprogramacion-${versionSeleccionada}`;

      if (formato === "excel") {
        const res = await exportarCronogramaExcel(
          nemonico,
          tipoSolicitud,
          usuario,
          vistaInversionista,
          ccli01,
        );
        const filename = `Cronograma de pagos - ${nemonico} - ${tipoLabel} - ${dateStr}.xlsx`;
        await downloadFile(res, filename);
      } else {
        const res = await exportarCronogramaPDF(
          nemonico,
          tipoSolicitud,
          usuario,
          vistaInversionista,
          ccli01,
        );
        const filename = `Cronograma de pagos - ${nemonico} - ${tipoLabel} - ${dateStr}.pdf`;
        await downloadFile(res, filename);
      }
      onClose();
    } catch (error) {
      reportGestionEmisionesError("descarga del cronograma", error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          borderRadius: "16px",
          p: "24px",
          width: "560px",
          maxWidth: "95vw",
        },
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: "8px" }}>
        <Typography
          sx={{ color: "#14205B", fontWeight: 700, fontSize: "22px" }}
        >
          Descargar Cronograma
        </Typography>
        <IconButton onClick={onClose} sx={{ p: 0 }} aria-label="Cerrar">
          <CloseIcon />
        </IconButton>
      </Box>

      <DialogContent sx={{ p: 0 }}>
        <Typography
          sx={{ color: "#667085", fontSize: "14px", mb: "20px", mt: "4px" }}
        >
          {vistaInversionista && cantidadValoresInversionista
            ? `El reporte mostrarÃ¡ el cronograma proporcional a los ${cantidadValoresInversionista} valores del inversionista.`
            : "Selecciona el formato de descarga:"}
        </Typography>

        <Box
          sx={{
            display: "flex",
            gap: "16px",
            mb: "24px",
          }}
        >
          <Box
            onClick={() => setFormato("excel")}
            sx={{
              flex: 1,
              border: "2px solid",
              borderColor: formato === "excel" ? "#2E7D32" : "#D0D5DD",
              borderRadius: "12px",
              p: "20px",
              cursor: "pointer",
              textAlign: "center",
              transition: "all 0.2s",
              bgcolor: formato === "excel" ? "#F6FEF9" : "white",
              "&:hover": {
                borderColor: formato === "excel" ? "#2E7D32" : "#98A2B3",
                boxShadow:
                  formato === "excel"
                    ? "0 0 0 3px rgba(46, 125, 50, 0.1)"
                    : "none",
              },
            }}
          >
            <ExcelIcon sx={{ fontSize: "48px", mb: "8px" }} />
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: "16px",
                color: "#2E7D32",
                mb: "4px",
              }}
            >
              Excel
            </Typography>
            <Typography
              sx={{ color: "#667085", fontSize: "12px", lineHeight: "1.4" }}
            >
              Formato editable
              <br />
              para análisis
            </Typography>
            {formato === "excel" && (
              <Typography
                sx={{
                  mt: "8px",
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#2E7D32",
                  bgcolor: "#ECFDF3",
                  borderRadius: "4px",
                  py: "2px",
                  display: "inline-block",
                  px: "8px",
                }}
              >
                Seleccionado
              </Typography>
            )}
          </Box>

          <Box
            onClick={() => setFormato("pdf")}
            sx={{
              flex: 1,
              border: "2px solid",
              borderColor: formato === "pdf" ? "#B42318" : "#D0D5DD",
              borderRadius: "12px",
              p: "20px",
              cursor: "pointer",
              textAlign: "center",
              transition: "all 0.2s",
              bgcolor: formato === "pdf" ? "#FFF6F6" : "white",
              "&:hover": {
                borderColor: formato === "pdf" ? "#B42318" : "#98A2B3",
                boxShadow:
                  formato === "pdf"
                    ? "0 0 0 3px rgba(180, 35, 24, 0.1)"
                    : "none",
              },
            }}
          >
            <PdfIcon iconColor="#B42318" sx={{ fontSize: "48px", mb: "8px" }} />
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: "16px",
                color: "#B42318",
                mb: "4px",
              }}
            >
              PDF
            </Typography>
            <Typography
              sx={{ color: "#667085", fontSize: "12px", lineHeight: "1.4" }}
            >
              Documento
              <br />
              imprimible
            </Typography>
            {formato === "pdf" && (
              <Typography
                sx={{
                  mt: "8px",
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#B42318",
                  bgcolor: "#FEF3F2",
                  borderRadius: "4px",
                  py: "2px",
                  display: "inline-block",
                  px: "8px",
                }}
              >
                Seleccionado
              </Typography>
            )}
          </Box>
        </Box>

        {versiones.length > 1 ? (
          <Box
            sx={{
              border: "1px solid #E4E7EC",
              borderRadius: "10px",
              p: "16px",
              mb: "24px",
              bgcolor: "#F9FAFB",
            }}
          >
            <Typography
              sx={{
                color: "#14205B",
                fontWeight: 600,
                fontSize: "14px",
                mb: "4px",
              }}
            >
              Contenido del reporte
            </Typography>
            <Typography sx={{ fontSize: "13px", color: "#475467" }}>
              {versionSeleccionada === 0
                ? "Cronograma original"
                : `Reprogramación ${versionSeleccionada ?? ""}`}
            </Typography>
            <Typography sx={{ fontSize: "12px", color: "#667085", mt: "4px" }}>
              Para descargar otra versión, selecciónala primero en el
              cronograma.
            </Typography>
            <FormControl component="fieldset" fullWidth sx={{ mt: "14px" }}>
              <RadioGroup
                value={contenidoReporte}
                onChange={(event) =>
                  setContenidoReporte(event.target.value as ContenidoReporte)
                }
              >
                <FormControlLabel
                  value="completo"
                  control={
                    <Radio sx={{ "&.Mui-checked": { color: "#1164E7" } }} />
                  }
                  label={
                    <Box>
                      <Typography
                        sx={{
                          fontWeight: 600,
                          fontSize: "13px",
                          color: "#344054",
                        }}
                      >
                        Cronograma completo (recomendado)
                      </Typography>
                      <Typography sx={{ fontSize: "12px", color: "#667085" }}>
                        Une las cuotas pagadas de todas las reprogramaciones y
                        el cronograma vigente, respetando sus fechas.
                      </Typography>
                    </Box>
                  }
                  sx={{ alignItems: "flex-start", mb: "8px" }}
                />
                <FormControlLabel
                  value="seleccionado"
                  control={
                    <Radio sx={{ "&.Mui-checked": { color: "#1164E7" } }} />
                  }
                  label={
                    <Box>
                      <Typography
                        sx={{
                          fontWeight: 600,
                          fontSize: "13px",
                          color: "#344054",
                        }}
                      >
                        Solo cronograma seleccionado
                      </Typography>
                      <Typography sx={{ fontSize: "12px", color: "#667085" }}>
                        {versionSeleccionada === 0
                          ? "Cronograma original"
                          : `Reprogramación ${versionSeleccionada ?? ""}`}
                      </Typography>
                    </Box>
                  }
                  sx={{ alignItems: "flex-start" }}
                />
              </RadioGroup>
            </FormControl>
          </Box>
        ) : (
          esReprogramado && (
            <Box
              sx={{
                border: "1px solid #E4E7EC",
                borderRadius: "10px",
                p: "16px",
                mb: "24px",
              }}
            >
              <Typography
                sx={{
                  color: "#14205B",
                  fontWeight: 600,
                  fontSize: "14px",
                  mb: "8px",
                }}
              >
                Versión del reporte:
              </Typography>
              <FormControl component="fieldset" fullWidth>
                <RadioGroup
                  value={contenidoReporte}
                  onChange={(event) =>
                    setContenidoReporte(event.target.value as ContenidoReporte)
                  }
                >
                  <FormControlLabel
                    value="completo"
                    control={
                      <Radio sx={{ "&.Mui-checked": { color: "#1164E7" } }} />
                    }
                    label={
                      <Box>
                        <Typography
                          sx={{
                            fontWeight: 600,
                            fontSize: "13px",
                            color: "#344054",
                          }}
                        >
                          Reporte completo (recomendado)
                        </Typography>
                        <Typography sx={{ fontSize: "12px", color: "#667085" }}>
                          Incluye cuotas pagadas del plan original + nuevo
                          cronograma reprogramado
                        </Typography>
                      </Box>
                    }
                    sx={{ alignItems: "flex-start", mb: "4px" }}
                  />
                  <FormControlLabel
                    value="original"
                    control={
                      <Radio sx={{ "&.Mui-checked": { color: "#1164E7" } }} />
                    }
                    label={
                      <Box>
                        <Typography
                          sx={{
                            fontWeight: 600,
                            fontSize: "13px",
                            color: "#344054",
                          }}
                        >
                          Solo cronograma original (histórico)
                        </Typography>
                        <Typography sx={{ fontSize: "12px", color: "#667085" }}>
                          Solo las cuotas del plan original antes de la
                          reprogramación
                        </Typography>
                      </Box>
                    }
                    sx={{ alignItems: "flex-start", mb: "4px" }}
                  />
                  <FormControlLabel
                    value="reprogramado"
                    control={
                      <Radio sx={{ "&.Mui-checked": { color: "#1164E7" } }} />
                    }
                    label={
                      <Box>
                        <Typography
                          sx={{
                            fontWeight: 600,
                            fontSize: "13px",
                            color: "#344054",
                          }}
                        >
                          Solo cronograma reprogramado
                        </Typography>
                        <Typography sx={{ fontSize: "12px", color: "#667085" }}>
                          Solo el cronograma vigente después de la
                          reprogramación
                        </Typography>
                      </Box>
                    }
                    sx={{ alignItems: "flex-start" }}
                  />
                </RadioGroup>
              </FormControl>
            </Box>
          )
        )}

        <Box
          sx={{
            display: "flex",
            gap: "12px",
            justifyContent: "flex-end",
          }}
        >
          <Button
            variant="outlined"
            onClick={onClose}
            disabled={isDownloading}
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
            onClick={handleDownload}
            disabled={isDownloading}
            sx={{
              borderRadius: "10px",
              textTransform: "none",
              fontSize: "16px",
              fontWeight: 600,
              px: "32px",
              height: "44px",
              backgroundColor: "#1164E7",
              "&.Mui-disabled": {
                backgroundColor: "#B2CCFF",
                color: "#FFFFFF",
              },
              "&:hover": { backgroundColor: "#0D54C4" },
            }}
          >
            {isDownloading ? (
              <>
                <CircularProgress
                  size={16}
                  sx={{ color: "white", mr: "8px" }}
                />
                Descargando...
              </>
            ) : (
              "Descargar"
            )}
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};
