import { Box, TextField, Typography } from "@mui/material";
import { Controller } from "react-hook-form";
import { ImageArea } from "../../../../../shared/ImageArea";
import { AboutUsInputsProps } from "../interfaces/AboutUsInputsProps";

export const AboutUsInputs = ({
  control,
  prefixName,
  titleName,
  descriptionName,
  buttonTextName,
  buttonUrlName,
  imageName,
  onUpload,
  onDelete,
}: AboutUsInputsProps) => {
  return (
    <Box className="flex flex-col gap-6">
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

      <Box>
        <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
          Texto de botón
        </Typography>
        <Controller
          name={buttonTextName}
          control={control}
          render={({ field, fieldState: { error } }) => (
            <TextField
              {...field}
              value={field.value ?? ""}
              fullWidth
              variant="outlined"
              placeholder="Texto de botón"
              error={!!error}
              helperText={error?.message}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />
          )}
        />
      </Box>

      <Box>
        <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
          URL de botón
        </Typography>
        <Controller
          name={buttonUrlName}
          control={control}
          render={({ field, fieldState: { error } }) => (
            <TextField
              {...field}
              value={field.value ?? ""}
              fullWidth
              variant="outlined"
              placeholder="http://example.com"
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
          height={450}
          onUpload={onUpload}
          onDelete={onDelete}
        />
      </Box>
    </Box>
  );
};
