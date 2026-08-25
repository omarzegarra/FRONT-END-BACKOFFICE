"use client";

import { Box, TextField, Typography } from "@mui/material";
import { Controller } from "react-hook-form";
import { ImageArea } from "modules/corporate-website/shared/ImageArea";
import type { WorkFormSectionProps } from "../interfaces/WorkFormSectionProps";

const LABEL_CLASS = "text-sm font-medium text-slate-700 mb-1 ml-1";

export function WorkFormInputs({
  control,
  nameConfig,
  onUpload,
  onDelete,
}: WorkFormSectionProps) {
  return (
    <Box className="flex flex-col gap-4">
      <Box>
        <Typography className={LABEL_CLASS}>Título</Typography>
        <Controller
          name={nameConfig.title}
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              placeholder="Trabaja con nosotros"
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />
          )}
        />
      </Box>

      <Box>
        <Typography className={LABEL_CLASS}>Descripción</Typography>
        <Controller
          name={nameConfig.description}
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              multiline
              rows={3}
              placeholder="Texto descriptivo del formulario de trabajo."
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />
          )}
        />
      </Box>

      <Box display="flex" gap={2} flexWrap="wrap">
        <Box flex={1} minWidth={220}>
          <Typography className={LABEL_CLASS}>
            Texto del botón de envío
          </Typography>
          <Controller
            name={nameConfig.buttonText}
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                placeholder="Más información"
                sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
              />
            )}
          />
        </Box>
        <Box flex={1} minWidth={220}>
          <Typography className={LABEL_CLASS}>Link de botón</Typography>
          <Controller
            name={nameConfig.buttonUrl}
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                placeholder="https://www.bumeran.com.pe/..."
                sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
              />
            )}
          />
        </Box>
      </Box>

      <Box>
        <Typography className={LABEL_CLASS}>Imagen</Typography>
        <ImageArea
          label=""
          name={nameConfig.image}
          control={control}
          onUpload={onUpload}
          onDelete={onDelete}
          width="100%"
          height={260}
        />
      </Box>
    </Box>
  );
}
