import { Box, TextField, Typography } from "@mui/material";
import { Controller } from "react-hook-form";
import { ImageArea } from "modules/corporate-website/shared/ImageArea/components/ImageArea";
import { BannerInputsProps } from "../interfaces/BannerInputProps";

const BannerInputs = ({
  control,
  prefixName,
  titleName,
  descriptionName,
  imageName,
  onUpload,
  onDelete,
}: BannerInputsProps) => {
  return (
    <Box className="py-6 flex flex-col gap-6">
      <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
        {/* Prefijo */}
        <Box>
          <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
            Prefijo
          </Typography>
          <Controller
            name={prefixName}
            control={control}
            render={({ field, fieldState: { error } }) => (
              <TextField
                {...field}
                value={field.value ?? ""}
                fullWidth
                variant="outlined"
                placeholder="Prefijo"
                error={!!error}
                helperText={error?.message}
                sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
              />
            )}
          />
        </Box>

        {/* Título */}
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
      </Box>

      {/* Descripción */}
      <Box>
        <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
          Descripción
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
              rows={3}
              variant="outlined"
              placeholder="Descripción"
              error={!!error}
              helperText={error?.message}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />
          )}
        />
      </Box>

      <Box sx={{ width: "100%", maxWidth: "500px" }}>
        <ImageArea
          label="Imagen"
          name={imageName}
          control={control}
          width="100%"
          height={430}
          onUpload={onUpload}
          onDelete={onDelete}
        />
      </Box>
    </Box>
  );
};

export default BannerInputs;
