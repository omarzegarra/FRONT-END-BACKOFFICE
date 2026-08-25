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
  ArrowDownIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { useSectionExpansion } from "modules/corporate-website/shared/hooks";
import { ImageArea } from "modules/corporate-website/shared/ImageArea";
import { SectionHeader } from "modules/corporate-website/modules/businesses/components/shared";
import type { BenefitsSectionProps } from "../interfaces/BenefitsSectionProps";
import type {
  BolsappBenefitItem,
  BolsappBenefitsConfig,
} from "modules/corporate-website/modules/businesses/interfaces/BusinessProfile";

const LABEL_CLASS = "text-sm font-medium text-gray-700 mb-1 ml-1";
const INPUT_SX = { "& .MuiOutlinedInput-root": { borderRadius: "12px" } };

const defaultBenefit: BolsappBenefitItem = {
  show: true,
  iconUrl: null,
  title: "",
  description: "",
};

const DEFAULT_BENEFITS_TITLE = "Beneficios de Bolsapp";

export function BenefitsSection({
  benefitsConfig,
  onBenefitsChange,
  onVisibilityChangePatch,
  sectionTitle = DEFAULT_BENEFITS_TITLE,
  onUpload,
  onDelete,
}: BenefitsSectionProps) {
  const expansion = useSectionExpansion({ initialExpanded: true });
  const { visible, benefits } = benefitsConfig;
  const handleVisibleChange = (v: boolean) => {
    if (onVisibilityChangePatch) {
      onVisibilityChangePatch({ benefits: { visible: v } });
    } else {
      onBenefitsChange({ visible: v });
    }
  };

  const setBenefits = (next: BolsappBenefitItem[]) =>
    onBenefitsChange({ benefits: next });

  const updateBenefit = (index: number, patch: Partial<BolsappBenefitItem>) => {
    const next = benefits.map((b, i) => (i === index ? { ...b, ...patch } : b));
    setBenefits(next);
  };

  const addBenefit = () => {
    setBenefits([...benefits, { ...defaultBenefit }]);
  };

  const removeBenefit = (index: number) => {
    setBenefits(benefits.filter((_, i) => i !== index));
  };

  const moveBenefit = (index: number, delta: number) => {
    const target = index + delta;
    if (target < 0 || target >= benefits.length) return;
    const next = [...benefits];
    [next[index], next[target]] = [next[target], next[index]];
    setBenefits(next);
  };

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <SectionHeader
        title={sectionTitle}
        visible={visible}
        onVisibleChange={handleVisibleChange}
        isExpanded={expansion.isExpanded}
        onToggle={expansion.toggle}
      />
      <Collapse in={expansion.isExpanded}>
        <Box
          sx={{
            py: 3,
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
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
              Agregar beneficios
            </Typography>
            <Button
              type="button"
              variant="outlined"
              size="small"
              onClick={addBenefit}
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
            {benefits.map((benefit, index) => (
              <Box
                key={index}
                className="border border-slate-200 rounded-xl p-4 flex flex-col gap-4 bg-white"
              >
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="flex-start"
                >
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={benefit.show}
                        onChange={(e) =>
                          updateBenefit(index, { show: e.target.checked })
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
                  <Box display="flex" gap={0.5}>
                    <IconButton
                      size="small"
                      onClick={() => moveBenefit(index, -1)}
                      disabled={index === 0}
                      sx={{ color: "#2563EB" }}
                    >
                      <ArrowUpIcon className="w-5 h-5" />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => moveBenefit(index, 1)}
                      disabled={index === benefits.length - 1}
                      sx={{ color: "#2563EB" }}
                    >
                      <ArrowDownIcon className="w-5 h-5" />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => removeBenefit(index)}
                      sx={{ color: "#EF4444" }}
                    >
                      <TrashIcon className="w-5 h-5" />
                    </IconButton>
                  </Box>
                </Box>

                <ImageArea
                  label="Icono"
                  value={benefit.iconUrl}
                  onChange={(url) => updateBenefit(index, { iconUrl: url })}
                  onUpload={onUpload}
                  onDelete={onDelete}
                  emptyTitle="Arrastra o selecciona la imagen"
                  emptySubtitle="Aceptamos .gif, .jpg y .png"
                  width={170}
                  height={150}
                />
                <Box>
                  <Typography className={LABEL_CLASS}>Título</Typography>
                  <TextField
                    placeholder="Título"
                    value={benefit.title}
                    onChange={(e) =>
                      updateBenefit(index, { title: e.target.value })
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
                    value={benefit.description}
                    onChange={(e) =>
                      updateBenefit(index, { description: e.target.value })
                    }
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
        </Box>
      </Collapse>
    </Box>
  );
}
