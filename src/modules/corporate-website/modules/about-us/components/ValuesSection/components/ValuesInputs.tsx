import { Box, TextField, Typography } from "@mui/material";
import { Controller } from "react-hook-form";
import { ValuesInputsProps } from "../interfaces/ValuesInputsProps";

const ValuesInputs = ({
  control,
  titleName,
  descriptionName,
}: ValuesInputsProps) => {
  return (
    <Box className="flex flex-col gap-6">
      <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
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
                variant="outlined"
                placeholder="Descripción"
                error={!!error}
                helperText={error?.message}
                sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
              />
            )}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default ValuesInputs;
