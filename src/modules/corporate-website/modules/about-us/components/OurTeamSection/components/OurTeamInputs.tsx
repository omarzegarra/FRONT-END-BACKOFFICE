import { Box, TextField, Typography } from "@mui/material";
import { Controller } from "react-hook-form";
import { OurTeamInputsProps } from "../interfaces/OurTeamInputsProps";

const OurTeamInputs = ({
  control,
  titleName,
  descriptionName,
}: OurTeamInputsProps) => {
  return (
    <Box className="py-6 flex flex-col gap-6">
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
    </Box>
  );
};

export default OurTeamInputs;
