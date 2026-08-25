"use client";

import { useRouter } from "next/navigation";
import { Box, Button, Collapse, Typography, TextField } from "@mui/material";
import { ImageArea } from "modules/corporate-website/shared/ImageArea";
import { CustomSwitch } from "modules/corporate-website/shared/CustomSwitch";
import { useSectionExpansion } from "modules/corporate-website/shared/hooks";
import { SectionHeader } from "../../../SectionHeader/SectionHeader";
import {
  getBolsappAdminPath,
  getCambipointAdminPath,
} from "modules/corporate-website/modules/businesses/utils";
import type { DigitalPlatformsSectionProps } from "../interfaces/DigitalPlatformsSectionProps";

const LABEL_CLASS = "text-sm font-medium text-gray-700 mb-1.5 ml-1";
const INPUT_SX = { "& .MuiOutlinedInput-root": { borderRadius: "12px" } };

const DEFAULT_GET_ADMIN_PATH = (companyId: number, abbreviation: string, index: number) =>
  index === 0
    ? getBolsappAdminPath(companyId, abbreviation)
    : getCambipointAdminPath(companyId, abbreviation);
const DEFAULT_PLACEHOLDERS: [string, string] = ["Bolsapp", "Cambipoint"];

export const DigitalPlatformsSection = ({
  abbreviation,
  companyId = 0,
  data,
  onChange,
  getAdminPath = DEFAULT_GET_ADMIN_PATH,
  placeholders = DEFAULT_PLACEHOLDERS,
  onUpload,
  onDelete,
}: DigitalPlatformsSectionProps) => {
  const router = useRouter();
  const expansion = useSectionExpansion({ initialExpanded: true });
  if (!data) return null;

  const updatePlatform = (
    index: number,
    patch: Partial<{
      isVisible: boolean;
      title: string;
      imageUrl: string | null;
      shortDescription: string;
      url: string;
    }>,
  ) => {
    const next = data.plataformasDigitales.map((item, i) =>
      i === index ? { ...item, ...patch } : item,
    );
    onChange({ plataformasDigitales: next });
  };

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <SectionHeader
        title="Plataformas digitales"
        isExpanded={expansion.isExpanded}
        onToggle={expansion.toggle}
      />
      <Collapse in={expansion.isExpanded}>
        <Box
          sx={{
            py: 3,
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: 3,
          }}
        >
          {data.plataformasDigitales.map((platform, index) => {
            const placeholder =
              placeholders[index] ??
              placeholders[placeholders.length - 1] ??
              "";

            return (
              <Box
                key={index}
                sx={{
                  border: "1px solid #E2E8F0",
                  borderRadius: 2,
                  p: 3,
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <CustomSwitch
                    checked={platform.isVisible ?? true}
                    onChange={(e) =>
                      updatePlatform(index, { isVisible: e.target.checked })
                    }
                    color="primary"
                    size="small"
                  />
                  <Typography
                    sx={{ fontSize: "0.875rem", fontWeight: 500, color: "#64748b" }}
                  >
                    Visible
                  </Typography>
                </Box>
                <Box>
                  <Typography className={LABEL_CLASS}>Título</Typography>
                  <TextField
                    placeholder={placeholder}
                    value={platform.title}
                    onChange={(e) =>
                      updatePlatform(index, { title: e.target.value })
                    }
                    fullWidth
                    variant="outlined"
                    size="small"
                    sx={INPUT_SX}
                  />
                </Box>
                <Box>
                  <ImageArea
                    label="Imagen"
                    value={platform.imageUrl}
                    onChange={(url) =>
                      updatePlatform(index, { imageUrl: url })
                    }
                    onUpload={onUpload}
                    onDelete={onDelete}
                    emptyTitle="Arrastra o selecciona la imagen"
                    emptySubtitle="Aceptamos .gif, .jpg y .png"
                    width="100%"
                    height={200}
                  />
                </Box>
                <Box>
                  <Typography className={LABEL_CLASS}>
                    Descripción breve
                  </Typography>
                  <TextField
                    placeholder="Descripción breve"
                    value={platform.shortDescription}
                    onChange={(e) =>
                      updatePlatform(index, {
                        shortDescription: e.target.value,
                      })
                    }
                    fullWidth
                    variant="outlined"
                    multiline
                    rows={2}
                    size="small"
                    sx={INPUT_SX}
                  />
                </Box>
                <Box>
                  <Typography className={LABEL_CLASS}>
                    URL de redirección (opcional)
                  </Typography>
                  <TextField
                    placeholder="https://ejemplo.com"
                    value={platform.url ?? ""}
                    onChange={(e) =>
                      updatePlatform(index, { url: e.target.value })
                    }
                    fullWidth
                    variant="outlined"
                    size="small"
                    sx={INPUT_SX}
                    helperText="Si se completa, el botón 'Conoce más' redirigirá a esta URL. Si está vacío, usará la ruta interna."
                  />
                </Box>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={() =>
                    router.push(getAdminPath(companyId, abbreviation, index))
                  }
                  sx={{
                    mt: 1,
                    backgroundColor: "#2563EB",
                    textTransform: "none",
                    fontWeight: 500,
                    borderRadius: "8px",
                    py: 1.25,
                    "&:hover": { backgroundColor: "#1d4ed8" },
                  }}
                >
                  Administrar contenido
                </Button>
              </Box>
            );
          })}
        </Box>
      </Collapse>
    </Box>
  );
};
