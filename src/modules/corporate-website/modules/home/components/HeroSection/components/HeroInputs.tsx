import { useState } from "react";
import { Box, TextField, Typography, ToggleButton, ToggleButtonGroup } from "@mui/material";
import { Controller, useController } from "react-hook-form";
import { ImageArea } from "../../../../../shared/ImageArea";
import { VideoArea } from "../../../../../shared/VideoArea";
import { HeroInputsProps } from "../interfaces/HeroInputsProps";

export const HeroInputs = ({
  control,
  titleName,
  descriptionName,
  imageName,
  showVideoName,
  videoUrlName,
  onUploadImage,
  onDeleteImage,
  onUploadVideo,
  onDeleteVideo,
}: HeroInputsProps) => {
  const { field: showVideoField } = useController({ name: showVideoName, control });
  const [activeTab, setActiveTab] = useState<"image" | "video">(
    showVideoField.value ? "video" : "image",
  );

  // Subir/eliminar el video decide directamente qué se muestra en la web pública
  // (showVideo), en vez de depender de en qué pestaña quedaste parado al guardar.
  const handleUploadVideo = async (file: File) => {
    const url = await onUploadVideo?.(file);
    if (url) showVideoField.onChange(true);
    return url ?? null;
  };

  const handleDeleteVideo = async (fileUrlOrName: string) => {
    await onDeleteVideo?.(fileUrlOrName);
    showVideoField.onChange(false);
    setActiveTab("image");
  };

  return (
    <Box className="flex flex-col gap-6">
      <Box>
        <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
          Título
        </Typography>
        <Controller
          name={titleName}
          control={control}
          render={({ field, fieldState: { error } }) => (
            <TextField
              {...field}
              value={field.value ?? ""}
              fullWidth
              variant="outlined"
              placeholder="Título"
              error={!!error}
              helperText={error?.message}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />
          )}
        />
      </Box>

      <Box>
        <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
          Párrafo
        </Typography>
        <Controller
          name={descriptionName}
          control={control}
          render={({ field, fieldState: { error } }) => (
            <TextField
              {...field}
              value={field.value ?? ""}
              fullWidth
              multiline
              rows={2}
              variant="outlined"
              placeholder="Párrafo"
              error={!!error}
              helperText={error?.message}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />
          )}
        />
      </Box>

      <Box>
        <Typography className="text-sm font-medium mb-2" sx={{ color: "#1e3a8a" }}>
          Contenido del hero
        </Typography>

        <ToggleButtonGroup
          exclusive
          value={activeTab}
          onChange={(_, next) => {
            if (next) setActiveTab(next);
          }}
          sx={{
            backgroundColor: "#EDEFF3",
            borderRadius: "10px",
            p: 0.5,
            mb: 2,
            "& .MuiToggleButton-root": {
              border: "none",
              borderRadius: "8px !important",
              textTransform: "none",
              fontWeight: 500,
              color: "#94a3b8",
              px: 3,
              py: 0.75,
            },
            "& .Mui-selected": {
              backgroundColor: "#fff !important",
              color: "#0f172a !important",
              boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
            },
          }}
        >
          <ToggleButton value="image">Imagen</ToggleButton>
          <ToggleButton value="video">Video</ToggleButton>
        </ToggleButtonGroup>

        {activeTab === "image" ? (
          <ImageArea
            name={imageName}
            control={control}
            width="100%"
            height={450}
            objectFit="cover"
            emptyTitle="Arrastra una imagen o haz clic para subir"
            emptySubtitle="JPG, PNG o WebP · Máx. 5MB"
            uploadButtonLabel="Subir imagen"
            onUpload={onUploadImage}
            onDelete={onDeleteImage}
          />
        ) : (
          <VideoArea
            name={videoUrlName}
            control={control}
            width="100%"
            height={450}
            objectFit="cover"
            uploadButtonLabel="Subir video"
            onUpload={handleUploadVideo}
            onDelete={handleDeleteVideo}
          />
        )}
      </Box>
    </Box>
  );
};
