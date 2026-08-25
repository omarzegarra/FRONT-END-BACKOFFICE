import { Box, TextField, Typography } from "@mui/material";
import { Controller } from "react-hook-form";
import { ImageArea } from "modules/corporate-website/shared/ImageArea/components/ImageArea";
import { SocialResponsibilityInputsProps } from "../interfaces/SocialResponsibilityInputsProps";

const SocialResponsibilityInputs = ({
  control,
  prefixName,
  titleName,
  paragraphName,
  imageName,
  onUpload,
  onDelete,
}: SocialResponsibilityInputsProps) => {
  return (
    <Box className="py-6 flex flex-col gap-6">
      <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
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
      </Box>

      <Box>
        <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
          Párrafo
        </Typography>
        <Controller
          name={paragraphName}
          control={control}
          render={({ field, fieldState: { error } }) => (
            <TextField
              {...field}
              value={field.value ?? ""}
              fullWidth
              multiline
              rows={5}
              variant="outlined"
              placeholder="Párrafo"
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

export default SocialResponsibilityInputs;
