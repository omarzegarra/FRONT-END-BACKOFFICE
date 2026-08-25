import { Box, TextField, Typography } from "@mui/material";
import { Controller } from "react-hook-form";
import { ContactInputsProps } from "../interfaces/ContactInputsProps";
import { ImageArea } from "../../../../../shared/ImageArea";

export const ContactInputs = ({
  control,
  mainImageName,
  buttonTextName,
  confirmationImageName,
  confirmationTitleName,
  confirmationDescriptionName,
  onUpload,
  onDelete,
}: ContactInputsProps) => {
  return (
    <Box className="flex flex-col gap-6">
      <Box sx={{ width: "100%", maxWidth: "500px" }}>
        <ImageArea
          label="Imagen"
          name={mainImageName}
          control={control}
          width="100%"
          height={400}
          onUpload={onUpload}
          onDelete={onDelete}
        />
      </Box>
      <Box>
        <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
          Texto del botón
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
              placeholder="Texto del botón"
              error={!!error}
              helperText={error?.message}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />
          )}
        />
      </Box>

      <Box sx={{ width: "100%", maxWidth: "250px" }}>
        <ImageArea
          label="Imagen de confirmación"
          name={confirmationImageName}
          control={control}
          width="100%"
          height={220}
          onUpload={onUpload}
          onDelete={onDelete}
        />
      </Box>

      <Box>
        <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
          Mensaje de confirmación - Titulo
        </Typography>
        <Controller
          name={confirmationTitleName}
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
          Mensaje de confirmación - Texto descriptivo
        </Typography>
        <Controller
          name={confirmationDescriptionName}
          control={control}
          render={({ field, fieldState: { error } }) => (
            <TextField
              {...field}
              value={field.value ?? ""}
              fullWidth
              multiline
              rows={3}
              variant="outlined"
              placeholder="Texto descriptivo"
              error={!!error}
              helperText={error?.message}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />
          )}
        />
      </Box>
    </Box>
  );
};
