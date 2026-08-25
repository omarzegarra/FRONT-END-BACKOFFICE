"use client";

import { Box, Collapse, Typography, TextField, Paper, Switch, Tooltip, IconButton } from "@mui/material";
import { TrashIcon, ChevronDownIcon, PlusIcon, LinkIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { useSectionExpansion } from "modules/corporate-website/shared/hooks";
import { ImageArea } from "modules/corporate-website/shared/ImageArea";
import { SectionHeader } from "modules/corporate-website/modules/businesses/components/shared";
import { RichTextEditorUncontrolled } from "modules/ui/RichTextEditor/RichTextEditor";
import type { HowItWorksSectionProps } from "../interfaces/HowItWorksSectionProps";
import type { BolsappHowItWorksStep } from "modules/corporate-website/modules/businesses/interfaces/BusinessProfile";

const LABEL_CLASS = "text-sm font-medium text-gray-700 mb-1 ml-1";
const INPUT_SX = { "& .MuiOutlinedInput-root": { borderRadius: "12px" } };

function nextStepNumber(steps: BolsappHowItWorksStep[]): number {
  if (steps.length === 0) return 1;
  return Math.max(...steps.map((s) => s.stepNumber)) + 1;
}

export function HowItWorksSection({
  howItWorksConfig,
  onHowItWorksChange,
  onVisibilityChangePatch,
  onUpload,
  onDelete,
}: HowItWorksSectionProps) {
  const expansion = useSectionExpansion({ initialExpanded: true });
  const [expandedSteps, setExpandedSteps] = useState<Set<number>>(new Set([0]));

  const { visible, title, description, steps } = howItWorksConfig;

  const handleVisibleChange = (v: boolean) => {
    if (onVisibilityChangePatch) {
      onVisibilityChangePatch({ howItWorks: { visible: v } });
    } else {
      onHowItWorksChange({ visible: v });
    }
  };

  const toggleStepExpanded = (idx: number) => {
    setExpandedSteps((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const addStep = () => {
    const newStep: BolsappHowItWorksStep = {
      stepNumber: nextStepNumber(steps),
      title: "",
      description: "",
      imageUrl: null,
      visible: false,
    };
    const nextSteps = [...steps, newStep];
    onHowItWorksChange({ steps: nextSteps });
    setExpandedSteps((prev) => new Set([...prev, nextSteps.length - 1]));
  };

  const removeStep = (idx: number) => {
    const step = steps[idx];
    const nextSteps = steps.filter((_, i) => i !== idx);
    const deletedIds = step.id
      ? [...(howItWorksConfig.deletedIds ?? []), step.id]
      : howItWorksConfig.deletedIds ?? [];
    onHowItWorksChange({ steps: nextSteps, deletedIds });
    setExpandedSteps((prev) => {
      const next = new Set<number>();
      prev.forEach((i) => { if (i < idx) next.add(i); else if (i > idx) next.add(i - 1); });
      return next;
    });
  };

  const updateStep = (idx: number, patch: Partial<BolsappHowItWorksStep>) => {
    const nextSteps = steps.map((s, i) => (i === idx ? { ...s, ...patch } : s));
    onHowItWorksChange({ steps: nextSteps });
  };

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <SectionHeader
        title="Como funciona"
        visible={visible}
        onVisibleChange={handleVisibleChange}
        isExpanded={expansion.isExpanded}
        onToggle={expansion.toggle}
      />
      <Collapse in={expansion.isExpanded}>
        <Box sx={{ py: 3, display: "flex", flexDirection: "column", gap: 3 }}>

          {/* Título y Descripción general */}
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 3 }}>
            <Box>
              <Typography className={LABEL_CLASS}>Título</Typography>
              <TextField
                placeholder="Título"
                value={title}
                onChange={(e) => onHowItWorksChange({ title: e.target.value })}
                fullWidth
                variant="outlined"
                sx={INPUT_SX}
              />
            </Box>
            <Box>
              <Typography className={LABEL_CLASS}>Descripción</Typography>
              <TextField
                placeholder="Descripción"
                value={description}
                onChange={(e) => onHowItWorksChange({ description: e.target.value })}
                fullWidth
                variant="outlined"
                sx={INPUT_SX}
              />
            </Box>
          </Box>

          {/* Lista de pasos */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {steps.map((step, idx) => {
              const isExpanded = expandedSteps.has(idx);
              return (
                <Box
                  key={idx}
                  sx={{
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: "12px",
                    overflow: "hidden",
                    backgroundColor: "#fff",
                  }}
                >
                  {/* Cabecera del acordeón */}
                  <Box
                    sx={{
                      px: 2,
                      py: 1.5,
                      bgcolor: "#F8FAFC",
                      borderBottom: isExpanded ? "1px solid" : "none",
                      borderColor: "divider",
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      cursor: "pointer",
                    }}
                    onClick={() => toggleStepExpanded(idx)}
                  >
                    {/* Número de paso */}
                    <Box
                      sx={{
                        width: 28,
                        height: 28,
                        borderRadius: "50%",
                        bgcolor: "#E2E8F0",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Typography sx={{ fontSize: "0.75rem", fontWeight: 600, color: "#475569" }}>
                        {step.stepNumber}
                      </Typography>
                    </Box>

                    {/* Título preview */}
                    <Typography
                      sx={{
                        flex: 1,
                        fontSize: "0.875rem",
                        fontWeight: 500,
                        color: "#1e293b",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {step.title || `Paso ${step.stepNumber}`}
                    </Typography>

                    {/* Toggle activo */}
                    <Tooltip title={step.visible !== false ? "Deshabilitar paso" : "Habilitar paso"}>
                      <Box
                        onClick={(e) => { e.stopPropagation(); updateStep(idx, { visible: !(step.visible !== false) }); }}
                        sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
                      >
                        <Typography sx={{ fontSize: "0.75rem", color: "#64748b" }}>
                          {step.visible !== false ? "Activo" : "Inactivo"}
                        </Typography>
                        <Switch
                          checked={step.visible !== false}
                          size="small"
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => updateStep(idx, { visible: e.target.checked })}
                          sx={{ "& .MuiSwitch-thumb": { boxShadow: "none" } }}
                        />
                      </Box>
                    </Tooltip>

                    {/* Botón eliminar */}
                    <Tooltip title="Eliminar paso">
                      <IconButton
                        size="small"
                        onClick={(e) => { e.stopPropagation(); removeStep(idx); }}
                        sx={{ color: "#EF4444", "&:hover": { bgcolor: "#FEE2E2" } }}
                      >
                        <TrashIcon style={{ width: 16, height: 16 }} />
                      </IconButton>
                    </Tooltip>

                    {/* Ícono expandir */}
                    <ChevronDownIcon
                      style={{
                        width: 18,
                        height: 18,
                        color: "#64748b",
                        flexShrink: 0,
                        transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.2s ease",
                      }}
                    />
                  </Box>

                  {/* Cuerpo del acordeón */}
                  <Collapse in={isExpanded}>
                    <Box sx={{ p: 3, display: "flex", flexDirection: "column", gap: 3 }}>
                      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 3 }}>
                        <Box>
                          <Typography className={LABEL_CLASS}>N° de paso</Typography>
                          <TextField
                            type="number"
                            inputProps={{ min: 1 }}
                            value={step.stepNumber || ""}
                            onChange={(e) => updateStep(idx, { stepNumber: parseInt(e.target.value, 10) || 1 })}
                            fullWidth
                            variant="outlined"
                            sx={INPUT_SX}
                          />
                        </Box>
                        <Box>
                          <Typography className={LABEL_CLASS}>Título</Typography>
                          <TextField
                            placeholder="Título"
                            value={step.title}
                            onChange={(e) => updateStep(idx, { title: e.target.value })}
                            fullWidth
                            variant="outlined"
                            sx={INPUT_SX}
                          />
                        </Box>
                      </Box>

                      <Box>
                        <Typography className={LABEL_CLASS}>Descripción</Typography>
                        <Box sx={{ border: "1px solid #E2E8F0", borderRadius: "12px", mt: 0.5 }}>
                          <RichTextEditorUncontrolled
                            value={step.description}
                            onChange={(val) => updateStep(idx, { description: val })}
                            placeholder="Descripción"
                            toolbarPreset="linkOnly"
                          />
                        </Box>
                        <Paper
                          elevation={0}
                          sx={{
                            mt: 1, px: 2, py: 1.25, borderRadius: "10px",
                            backgroundColor: "#EFF6FF", border: "1px solid #BFDBFE",
                            display: "flex", alignItems: "flex-start", gap: 1.25,
                          }}
                        >
                          <LinkIcon style={{ width: 16, height: 16, color: "#2563EB", marginTop: 2, flexShrink: 0 }} />
                          <Typography sx={{ fontSize: "0.8rem", color: "#1D4ED8", lineHeight: 1.6 }}>
                            <strong>¿Cómo agregar un hipervínculo?</strong> Selecciona el texto que quieres enlazar, luego haz clic en el ícono{" "}
                            <LinkIcon style={{ width: 12, height: 12, display: "inline", verticalAlign: "middle" }} />{" "}
                            de la barra del editor, ingresa la URL y confirma.
                          </Typography>
                        </Paper>
                      </Box>

                      <ImageArea
                        label="Imagen"
                        value={step.imageUrl}
                        onChange={(url) => updateStep(idx, { imageUrl: url })}
                        onUpload={onUpload}
                        onDelete={onDelete}
                        emptyTitle="Arrastra o selecciona la imagen"
                        emptySubtitle="Aceptamos .gif, .jpg y .png"
                        width={500}
                        height={420}
                      />
                    </Box>
                  </Collapse>
                </Box>
              );
            })}
          </Box>

          {/* Botón agregar paso */}
          <Box
            onClick={addStep}
            sx={{
              border: "2px dashed #CBD5E1",
              borderRadius: "12px",
              py: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
              cursor: "pointer",
              color: "#64748b",
              "&:hover": { borderColor: "#94A3B8", bgcolor: "#F8FAFC", color: "#1e293b" },
              transition: "all 0.2s ease",
            }}
          >
            <PlusIcon style={{ width: 18, height: 18 }} />
            <Typography sx={{ fontSize: "0.875rem", fontWeight: 500 }}>
              Agregar paso
            </Typography>
          </Box>

        </Box>
      </Collapse>
    </Box>
  );
}
