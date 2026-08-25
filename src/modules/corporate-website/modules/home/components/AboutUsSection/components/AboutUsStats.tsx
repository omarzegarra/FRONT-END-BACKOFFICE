import { Box, TextField, Typography } from "@mui/material";
import { Controller, useFieldArray } from "react-hook-form";
import { AboutUsStatsProps } from "../interfaces/AboutUsStatsProps";

export const AboutUsStats = ({ control, statsName }: AboutUsStatsProps) => {
  const { fields } = useFieldArray({
    control,
    name: statsName,
  });

  return (
    <Box className="flex flex-col gap-4 mt-2">
      {fields.map((field, index) => (
        <Box key={field.id} className="grid grid-cols-2 gap-4">
          {/* Indicator Name */}
          <Box>
            <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
              Indicador
            </Typography>
            <Controller
              name={`${statsName}.${index}.indicator` as any}
              control={control}
              render={({ field: fieldProp, fieldState: { error } }) => (
                <TextField
                  {...fieldProp}
                  value={fieldProp.value ?? ""}
                  fullWidth
                  variant="outlined"
                  placeholder="Indicador"
                  error={!!error}
                  helperText={error?.message}
                  sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
                />
              )}
            />
          </Box>

          {/* Value Name */}
          <Box>
            <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
              Valor
            </Typography>
            <Controller
              name={`${statsName}.${index}.value` as any}
              control={control}
              render={({ field: fieldProp, fieldState: { error } }) => (
                <TextField
                  {...fieldProp}
                  value={fieldProp.value ?? ""}
                  fullWidth
                  variant="outlined"
                  placeholder="Valor"
                  error={!!error}
                  helperText={error?.message}
                  sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
                />
              )}
            />
          </Box>
        </Box>
      ))}
    </Box>
  );
};
