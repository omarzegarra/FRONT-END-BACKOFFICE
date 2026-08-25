"use client";

import { Box, Button, Collapse, IconButton, TextField, Typography } from "@mui/material";
import { TrashIcon } from "@heroicons/react/24/outline";
import { ImageArea } from "modules/corporate-website/shared/ImageArea";
import { useSectionExpansion } from "modules/corporate-website/shared/hooks";
import { SectionHeader } from "modules/corporate-website/modules/businesses/components/shared";
import type { SafPlatformDetailConfig } from "modules/corporate-website/modules/businesses/interfaces/BusinessProfile";

const LABEL_CLASS = "text-sm font-medium text-gray-700 mb-1.5 ml-1";
const INPUT_SX = { "& .MuiOutlinedInput-root": { borderRadius: "12px" } };

interface FondosAdminFormProps {
  config: SafPlatformDetailConfig;
  onPatch: (patch: Partial<SafPlatformDetailConfig>) => void;
  onVisibilityChange?: (patch: Partial<SafPlatformDetailConfig>) => void;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
}

export const FondosAdminForm = ({
  config,
  onPatch,
  onVisibilityChange,
  onUpload,
  onDelete,
}: FondosAdminFormProps) => {
  const portadaExpansion = useSectionExpansion({ initialExpanded: true });
  const beneficiosExpansion = useSectionExpansion({ initialExpanded: true });

  const portada = {
    visible: config.portada?.visible ?? true,
    title: config.portada?.title ?? "",
    description: config.portada?.description ?? "",
    imageUrl: config.portada?.imageUrl ?? null,
    secondaryTitle: config.portada?.secondaryTitle ?? "",
    secondaryDescription: config.portada?.secondaryDescription ?? "",
    videoUrl: config.portada?.videoUrl ?? "",
  };
  const beneficiosRaw = config.beneficios ?? {
    visible: true,
    prefix: "",
    title: "",
    imageUrl: null,
    items: [{ contentTitle: "", contentDescription: "" }],
  };
  const beneficios = {
    ...beneficiosRaw,
    items:
      beneficiosRaw.items && beneficiosRaw.items.length > 0
        ? beneficiosRaw.items
        : [{ contentTitle: "", contentDescription: "" }],
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <Box className="bg-white rounded-xl overflow-hidden">
        <SectionHeader
          title="Portada"
          visible={portada.visible}
          onVisibleChange={(v) => {
            onPatch({ portada: { ...portada, visible: v } });
            onVisibilityChange?.({ portada: { ...portada, visible: v } });
          }}
          isExpanded={portadaExpansion.isExpanded}
          onToggle={portadaExpansion.toggle}
        />
        <Collapse in={portadaExpansion.isExpanded}>
          <Box
            sx={{
              py: 3,
              display: "flex",
              flexDirection: "column",
              gap: 3,
            }}
          >
            <Box>
              <Typography className={LABEL_CLASS}>Título</Typography>
              <TextField
                placeholder="¿Qué es un Fondo de inversión?"
                value={portada.title}
                onChange={(e) =>
                  onPatch({ portada: { ...portada, title: e.target.value } })
                }
                fullWidth
                variant="outlined"
                sx={INPUT_SX}
              />
            </Box>
            <Box>
              <Typography className={LABEL_CLASS}>Descripción</Typography>
              <TextField
                placeholder="Descripción"
                value={portada.description}
                onChange={(e) =>
                  onPatch({
                    portada: { ...portada, description: e.target.value },
                  })
                }
                fullWidth
                variant="outlined"
                multiline
                rows={4}
                sx={INPUT_SX}
              />
            </Box>
            <Box>
              <Typography className={LABEL_CLASS}>
                URL de video YouTube (opcional)
              </Typography>
              <TextField
                placeholder="https://www.youtube.com/watch?v=..."
                value={portada.videoUrl}
                onChange={(e) =>
                  onPatch({ portada: { ...portada, videoUrl: e.target.value } })
                }
                fullWidth
                variant="outlined"
                sx={INPUT_SX}
                helperText={
                  portada.videoUrl?.trim()
                    ? "El video reemplazará la imagen en la web."
                    : "Si se completa, el video de YouTube reemplaza la imagen."
                }
              />
            </Box>
            <Box sx={{ opacity: portada.videoUrl?.trim() ? 0.4 : 1, transition: "opacity 0.2s" }}>
              <ImageArea
                label={portada.videoUrl?.trim() ? "Imagen (desactivada por el video)" : "Imagen"}
                value={portada.imageUrl}
                onChange={(url) =>
                  onPatch({ portada: { ...portada, imageUrl: url } })
                }
                onUpload={onUpload}
                onDelete={onDelete}
                emptyTitle="Arrastra o selecciona la imagen"
                emptySubtitle="Aceptamos .gif, .jpg y .png"
                width="100%"
                height={300}
              />
            </Box>
            <Box>
              <Typography className={LABEL_CLASS}>Título secundario</Typography>
              <TextField
                placeholder="¿Qué es la cuota y el valor cuota?"
                value={portada.secondaryTitle}
                onChange={(e) =>
                  onPatch({
                    portada: { ...portada, secondaryTitle: e.target.value },
                  })
                }
                fullWidth
                variant="outlined"
                sx={INPUT_SX}
              />
            </Box>
            <Box>
              <Typography className={LABEL_CLASS}>
                Descripción secundaria
              </Typography>
              <TextField
                placeholder="Descripción"
                value={portada.secondaryDescription}
                onChange={(e) =>
                  onPatch({
                    portada: {
                      ...portada,
                      secondaryDescription: e.target.value,
                    },
                  })
                }
                fullWidth
                variant="outlined"
                multiline
                rows={6}
                sx={INPUT_SX}
              />
            </Box>
          </Box>
        </Collapse>
      </Box>

      <Box className="bg-white rounded-xl overflow-hidden shadow-sm">
        <SectionHeader
          title="Beneficios"
          visible={beneficios.visible}
          onVisibleChange={(v) => {
            onPatch({ beneficios: { ...beneficios, visible: v } });
            onVisibilityChange?.({ beneficios: { ...beneficios, visible: v } });
          }}
          isExpanded={beneficiosExpansion.isExpanded}
          onToggle={beneficiosExpansion.toggle}
        />
        <Collapse in={beneficiosExpansion.isExpanded}>
          <Box
            sx={{
              py: 3,
              display: "flex",
              flexDirection: "column",
              gap: 3,
            }}
          >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                gap: 3,
              }}
            >
              <Box>
                <Typography className={LABEL_CLASS}>Prefijo</Typography>
                <TextField
                  placeholder="HAZ CRECER TU DINERO"
                  value={beneficios.prefix}
                  onChange={(e) =>
                    onPatch({
                      beneficios: { ...beneficios, prefix: e.target.value },
                    })
                  }
                  fullWidth
                  variant="outlined"
                  sx={INPUT_SX}
                />
              </Box>
              <Box>
                <Typography className={LABEL_CLASS}>Título</Typography>
                <TextField
                  placeholder="Beneficios de invertir en Fondos de Inversión"
                  value={beneficios.title}
                  onChange={(e) =>
                    onPatch({
                      beneficios: { ...beneficios, title: e.target.value },
                    })
                  }
                  fullWidth
                  variant="outlined"
                  sx={INPUT_SX}
                />
              </Box>
            </Box>
            <Box sx={{ maxWidth: 300 }}>
              <ImageArea
                label="Imagen"
                value={beneficios.imageUrl}
                onChange={(url) =>
                  onPatch({ beneficios: { ...beneficios, imageUrl: url } })
                }
                onUpload={onUpload}
                onDelete={onDelete}
                emptyTitle="Arrastra o selecciona la imagen"
                emptySubtitle="Aceptamos .gif, .jpg y .png"
                width="100%"
                height={300}
              />
            </Box>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              flexWrap="wrap"
              gap={2}
            >
              <Typography
                sx={{ fontWeight: 450, color: "#1e293b", fontSize: "16px" }}
              >
                Beneficios de contenido
              </Typography>
              <Button
                type="button"
                variant="outlined"
                size="small"
                onClick={() =>
                  onPatch({
                    beneficios: {
                      ...beneficios,
                      items: [
                        ...beneficios.items,
                        { contentTitle: "", contentDescription: "" },
                      ],
                    },
                  })
                }
                sx={{
                  textTransform: "none",
                  fontWeight: 450,
                  fontSize: "0.875rem",
                  borderRadius: "8px",
                  padding: "6px 20px",
                  borderColor: "#2563EB",
                  color: "#2563EB",
                  backgroundColor: "transparent",
                  "&:hover": {
                    borderColor: "#1d4ed8",
                    backgroundColor: "rgba(37, 99, 235, 0.04)",
                  },
                }}
              >
                + Agregar beneficio
              </Button>
            </Box>
            {beneficios.items.map((item, index) => (
              <Box
                key={index}
                className="border border-slate-200 rounded-xl p-4 flex flex-col gap-4 bg-white"
              >
                <Box
                  display="flex"
                  justifyContent="flex-end"
                  alignItems="center"
                  mb={-1}
                >
                  <IconButton
                    size="small"
                    onClick={() => {
                      const next = beneficios.items.filter((_, i) => i !== index);
                      onPatch({
                        beneficios: {
                          ...beneficios,
                          items: next.length > 0 ? next : [{ contentTitle: "", contentDescription: "" }],
                        },
                      });
                    }}
                    disabled={beneficios.items.length === 1}
                    sx={{ color: "#EF4444" }}
                  >
                    <TrashIcon className="w-5 h-5" />
                  </IconButton>
                </Box>
                <Box>
                  <Typography className={LABEL_CLASS}>
                    Título de contenido
                  </Typography>
                  <TextField
                    placeholder="Ej: Administración profesional"
                    value={item.contentTitle ?? ""}
                    onChange={(e) => {
                      const next = beneficios.items.map((b, i) =>
                        i === index
                          ? { ...b, contentTitle: e.target.value }
                          : b
                      );
                      onPatch({ beneficios: { ...beneficios, items: next } });
                    }}
                    fullWidth
                    variant="outlined"
                    sx={INPUT_SX}
                  />
                </Box>
                <Box>
                  <Typography className={LABEL_CLASS}>
                    Descripción de contenido
                  </Typography>
                  <TextField
                    placeholder="Descripción del beneficio"
                    value={item.contentDescription ?? ""}
                    onChange={(e) => {
                      const next = beneficios.items.map((b, i) =>
                        i === index
                          ? { ...b, contentDescription: e.target.value }
                          : b
                      );
                      onPatch({ beneficios: { ...beneficios, items: next } });
                    }}
                    fullWidth
                    variant="outlined"
                    multiline
                    rows={2}
                    sx={INPUT_SX}
                  />
                </Box>
              </Box>
            ))}
          </Box>
        </Collapse>
      </Box>
    </Box>
  );
};
