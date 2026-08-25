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
  Radio,
  RadioGroup,
} from "@mui/material";
import {
  ArrowUpIcon,
  ArrowDownIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { SectionHeader } from "../../SectionHeader/SectionHeader";
import { PdfFileArea } from "modules/corporate-website/shared/PdfFileArea";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";
import { AddCategoryModal } from "./AddCategoryModal/AddCategoryModal";
import { PeriodicFilesSection } from "./PeriodicFilesSection";
import { CATEGORIES_PAGE_SIZE } from "../hooks/useTransparencySection";
import type { TransparencySectionViewProps } from "../interfaces/TransparencySectionViewProps";

const LABEL_CLASS = "text-sm font-medium text-gray-700 mb-1.5 ml-1";
const INPUT_SX = { "& .MuiOutlinedInput-root": { borderRadius: "12px" } };

export const TransparencySection = ({
  data,
  isCategoryExpanded,
  toggleCategory,
  updateCategory,
  updateItem,
  addItem,
  removeItem,
  removeCategory,
  moveItem,
  addCategoryModalOpen,
  onOpenAddCategory,
  onCloseAddCategory,
  onConfirmAddCategory,
  onPdfUpload,
  onPdfDelete,
  isRemoveModalOpen,
  removingPending,
  removePendingKind,
  onCancelRemovePending,
  onConfirmRemovePending,
  categoryPage,
  totalCategoryPages,
  onCategoryPageChange,
  companyId,
  showPeriodicFiles,
}: TransparencySectionViewProps) => {
  if (!data) return null;

  return (
    <Box
      sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 3 }}
    >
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
          Categorías de Transparencia
        </Typography>
        <Button
          type="button"
          variant="outlined"
          size="small"
          onClick={onOpenAddCategory}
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
          + Agregar categoría
        </Button>
      </Box>

      <AddCategoryModal
        open={addCategoryModalOpen}
        onClose={onCloseAddCategory}
        onConfirm={onConfirmAddCategory}
      />

      <CustomModalConfirmation
        open={isRemoveModalOpen}
        onClose={onCancelRemovePending}
        onConfirm={onConfirmRemovePending}
        title={
          removePendingKind === "category"
            ? "¿Eliminar categoría?"
            : "¿Eliminar documento?"
        }
        content={
          removePendingKind === "category"
            ? "Se eliminará la categoría junto con todos sus documentos. Dejarán de mostrarse en el sitio público."
            : "El documento dejará de mostrarse en el sitio público."
        }
        question="¿Deseas continuar con la eliminación?"
        labelPrimary={removingPending ? "Eliminando..." : "Eliminar"}
        labelSecundary="Cancelar"
      />

      {data.categories
        .map((category, catIndex) => ({ category, catIndex }))
        .slice(
          categoryPage * CATEGORIES_PAGE_SIZE,
          categoryPage * CATEGORIES_PAGE_SIZE + CATEGORIES_PAGE_SIZE,
        )
        .map(({ category, catIndex }) => (
        <Box
          key={catIndex}
          className="bg-white rounded-xl overflow-hidden"
        >
          <SectionHeader
            title={category.title}
            visible={category.visible}
            onVisibleChange={(v) => updateCategory(catIndex, { visible: v })}
            isExpanded={isCategoryExpanded(catIndex)}
            onToggle={() => toggleCategory(catIndex)}
            onDelete={() => removeCategory(catIndex)}
          />
          <Collapse in={isCategoryExpanded(catIndex)}>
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
                  sx={{ fontWeight: 450, color: "#1e293b", fontSize: "16px" }}
                >
                  Agregar archivo o enlace
                </Typography>
                <Button
                  type="button"
                  variant="outlined"
                  size="small"
                  onClick={() => addItem(catIndex)}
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
                {category.items.map((item, itemIndex) => {
                  const resolvedType =
                    item.type ?? (item.documentUrl?.trim() ? "link" : "file");
                  const isLink = resolvedType === "link";
                  const isFile = resolvedType === "file";

                  return (
                  <Box
                    key={itemIndex}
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
                            checked={item.isVisible}
                            onChange={(e) =>
                              updateItem(catIndex, itemIndex, {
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
                          onClick={() => moveItem(catIndex, itemIndex, -1)}
                          disabled={itemIndex === 0}
                          className="hover:bg-slate-100"
                          sx={{ color: "#2563EB" }}
                        >
                          <ArrowUpIcon className="w-5 h-5" />
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={() => moveItem(catIndex, itemIndex, 1)}
                          disabled={itemIndex === category.items.length - 1}
                          className="hover:bg-slate-100"
                          sx={{ color: "#2563EB" }}
                        >
                          <ArrowDownIcon className="w-5 h-5" />
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={() => removeItem(catIndex, itemIndex)}
                          className="hover:bg-red-50"
                          sx={{ color: "#EF4444" }}
                        >
                          <TrashIcon className="w-5 h-5" />
                        </IconButton>
                      </Box>
                    </Box>

                    <Box>
                      <Typography className={LABEL_CLASS}>
                        Nombre de documento o enlace
                      </Typography>
                      <TextField
                        value={item.documentName}
                        onChange={(e) =>
                          updateItem(catIndex, itemIndex, {
                            documentName: e.target.value,
                          })
                        }
                        fullWidth
                        variant="outlined"
                        placeholder="Nombre de documento o enlace"
                        sx={INPUT_SX}
                      />
                    </Box>

                    <Box>
                      <Typography className={LABEL_CLASS}>
                        Tipo de documento
                      </Typography>
                      <RadioGroup
                        row
                        value={resolvedType}
                        onChange={(e) => {
                          const nextType = e.target.value as "file" | "link";
                          const patch: any =
                            nextType === "link"
                              ? {
                                  type: "link" as const,
                                  documentUrl: item.documentUrl ?? "",
                                  fileName: "",
                                }
                              : {
                                  type: "file" as const,
                                  documentUrl: "",
                                  fileName: item.fileName ?? "",
                                };
                          updateItem(catIndex, itemIndex, patch);
                        }}
                      >
                        <FormControlLabel
                          value="file"
                          control={<Radio size="small" />}
                          label="Archivo"
                          sx={{ "& .MuiFormControlLabel-label": { color: "#374151", fontSize: "0.875rem" } }}
                        />
                        <FormControlLabel
                          value="link"
                          control={<Radio size="small" />}
                          label="Enlace"
                          sx={{ "& .MuiFormControlLabel-label": { color: "#374151", fontSize: "0.875rem" } }}
                        />
                      </RadioGroup>
                    </Box>

                    <Box>
                      <Typography className={LABEL_CLASS}>
                        URL del documento
                      </Typography>
                      <TextField
                        value={item.documentUrl}
                        disabled={!isLink}
                        onChange={(e) =>
                          updateItem(catIndex, itemIndex, {
                            documentUrl: e.target.value,
                          })
                        }
                        fullWidth
                        variant="outlined"
                        placeholder="Digite enlace"
                        sx={INPUT_SX}
                      />
                    </Box>

                    <Box
                      sx={{
                        opacity: isFile ? 1 : 0.5,
                        pointerEvents: isFile ? "auto" : "none",
                      }}
                    >
                      <PdfFileArea
                        label="Archivo"
                        value={item.fileName}
                        onChange={(fileName) =>
                          updateItem(catIndex, itemIndex, { fileName })
                        }
                        onUpload={onPdfUpload}
                        onDelete={onPdfDelete}
                      />
                    </Box>
                  </Box>
                )})}
              </Box>
            </Box>
          </Collapse>
        </Box>
      ))}

      {totalCategoryPages > 1 && (
        <Box display="flex" justifyContent="center" alignItems="center" gap={2}>
          <Button
            size="small"
            variant="outlined"
            disabled={categoryPage === 0}
            onClick={() => onCategoryPageChange(categoryPage - 1)}
            sx={{ textTransform: "none", borderRadius: "8px" }}
          >
            Anterior
          </Button>
          <Typography sx={{ fontSize: "0.875rem", color: "#64748b" }}>
            Página {categoryPage + 1} de {totalCategoryPages}
          </Typography>
          <Button
            size="small"
            variant="outlined"
            disabled={categoryPage >= totalCategoryPages - 1}
            onClick={() => onCategoryPageChange(categoryPage + 1)}
            sx={{ textTransform: "none", borderRadius: "8px" }}
          >
            Siguiente
          </Button>
        </Box>
      )}

      {showPeriodicFiles && companyId && companyId > 0 && (
        <PeriodicFilesSection companyId={companyId} />
      )}
    </Box>
  );
};
