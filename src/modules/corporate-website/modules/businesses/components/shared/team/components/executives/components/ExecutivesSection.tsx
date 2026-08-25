"use client";

import {
  Box,
  Collapse,
  Typography,
  TextField,
  Button,
  IconButton,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import {
  ArrowUpIcon,
  ArrowDownIcon as ArrowDownIconHero,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { ImageArea } from "modules/corporate-website/shared/ImageArea/components/ImageArea";
import { PdfFileArea } from "modules/corporate-website/shared/PdfFileArea";
import { CollapsibleSectionHeader } from "../../CollapsibleSectionHeader";
import type { ExecutivesSectionViewProps } from "../interfaces/ExecutivesSectionViewProps";

const LABEL_CLASS = "text-sm font-medium text-gray-700 mb-1.5 ml-1";
const INPUT_SX = { "& .MuiOutlinedInput-root": { borderRadius: "12px" } };

export const ExecutivesSection = ({
  executives,
  expansion,
  updateExecutive,
  addExecutive,
  removeExecutive,
  moveExecutive,
  onUpload,
  onDelete,
  onPdfUpload,
  onPdfDelete,
}: ExecutivesSectionViewProps) => (
  <Box className="bg-white rounded-xl overflow-hidden">
    <CollapsibleSectionHeader
      title="Principales Ejecutivos"
      isExpanded={expansion.isExpanded}
      onToggle={expansion.toggle}
    />
    <Collapse in={expansion.isExpanded}>
      <Box className="py-6" sx={{ bgcolor: "white" }}>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          flexWrap="wrap"
          gap={2}
          mb={3}
        >
          <Typography
            className="text-base font-bold text-slate-800"
            sx={{ fontWeight: 450, color: "#1e293b", fontSize: "16px" }}
          >
            Agregar miembros
          </Typography>
          <Button
            type="button"
            variant="outlined"
            size="small"
            onClick={addExecutive}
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
            + Agregar
          </Button>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {executives.map((member, index) => (
            <Box
              key={index}
              sx={{
                border: "1px solid #E2E8F0",
                borderRadius: "12px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: 3,
                backgroundColor: "#fff",
              }}
            >
              <Box className="flex justify-between items-center">
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={member.isVisible}
                      onChange={(e) =>
                        updateExecutive(index, {
                          isVisible: e.target.checked,
                        })
                      }
                      size="small"
                      sx={{
                        color: "#2563EB",
                        "&.Mui-checked": { color: "#2563EB" },
                      }}
                    />
                  }
                  label={
                    <Typography className="text-sm font-bold text-slate-700">
                      ¿Mostrar?
                    </Typography>
                  }
                />
                <Box className="flex gap-1">
                  <IconButton
                    size="small"
                    onClick={() => moveExecutive(index, -1)}
                    disabled={index === 0}
                    className="hover:bg-slate-100"
                    sx={{ color: "#2563EB" }}
                  >
                    <ArrowUpIcon className="w-5 h-5" />
                  </IconButton>
                  <IconButton
                    size="small"
                    onClick={() => moveExecutive(index, 1)}
                    disabled={index === executives.length - 1}
                    className="hover:bg-slate-100"
                    sx={{ color: "#2563EB" }}
                  >
                    <ArrowDownIconHero className="w-5 h-5" />
                  </IconButton>
                  <IconButton
                    size="small"
                    onClick={() => removeExecutive(index)}
                    className="hover:bg-red-50"
                    sx={{ color: "#EF4444" }}
                  >
                    <TrashIcon className="w-5 h-5" />
                  </IconButton>
                </Box>
              </Box>

              <Box>
                <Typography className={LABEL_CLASS}>Nombre</Typography>
                <TextField
                  value={member.name}
                  onChange={(e) =>
                    updateExecutive(index, { name: e.target.value })
                  }
                  fullWidth
                  variant="outlined"
                  placeholder="Nombre"
                  sx={INPUT_SX}
                />
              </Box>

              <Box>
                <Typography className={LABEL_CLASS}>Cargo</Typography>
                <TextField
                  value={member.position}
                  onChange={(e) =>
                    updateExecutive(index, { position: e.target.value })
                  }
                  fullWidth
                  variant="outlined"
                  placeholder="Cargo"
                  sx={INPUT_SX}
                />
              </Box>

              <Box>
                <ImageArea
                  label="Foto"
                  value={member.photo}
                  onChange={(v) => updateExecutive(index, { photo: v })}
                  width={260}
                  height={350}
                  onUpload={onUpload}
                  onDelete={onDelete}
                />
              </Box>

              <Box>
                <PdfFileArea
                  label="Archivo PDF"
                  value={member.pdfFileName}
                  onChange={(fileName) =>
                    updateExecutive(index, { pdfFileName: fileName })
                  }
                  onUpload={onPdfUpload}
                  onDelete={onPdfDelete}
                />
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Collapse>
  </Box>
);
