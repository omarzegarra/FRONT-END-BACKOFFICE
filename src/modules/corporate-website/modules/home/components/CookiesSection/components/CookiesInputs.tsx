import { Box, TextField, Typography } from "@mui/material";
import { Control, Controller } from "react-hook-form";
import { CookiesInputsProps } from "../interfaces/CookiesInputsProps";

export const CookiesInputs = ({ control, nameConfig }: CookiesInputsProps) => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {/* Cookies */}
      <Box>
        <Typography
          variant="subtitle1"
          sx={{ color: "#1e3a8a", fontWeight: 600, mb: 3 }}
        >
          Cookies
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <Box>
            <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
              Política de cookies
            </Typography>
            <Controller
              name={nameConfig.cookiePolicy}
              control={control}
              render={({ field, fieldState: { error } }) => (
                <TextField
                  {...field}
                  value={field.value ?? ""}
                  fullWidth
                  multiline
                  rows={2}
                  variant="outlined"
                  placeholder="Política de cookies"
                  error={!!error}
                  helperText={error?.message}
                  sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
                />
              )}
            />
          </Box>
          <Box>
            <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
              Link de políticas de cookies
            </Typography>
            <Controller
              name={nameConfig.cookiePolicyUrl}
              control={control}
              render={({ field, fieldState: { error } }) => (
                <TextField
                  {...field}
                  value={field.value ?? ""}
                  fullWidth
                  variant="outlined"
                  placeholder="https://www.google.com"
                  error={!!error}
                  helperText={error?.message}
                  sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
                />
              )}
            />
          </Box>
        </Box>
      </Box>

      {/* Configurar popup */}
      <Box>
        <Typography
          variant="subtitle1"
          sx={{ color: "#1e3a8a", fontWeight: 600, mb: 3 }}
        >
          Configurar popup de cookies
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <Box>
            <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
              Configuración de cookies
            </Typography>
            <Controller
              name={nameConfig.cookiePopupConfig}
              control={control}
              render={({ field, fieldState: { error } }) => (
                <TextField
                  {...field}
                  value={field.value ?? ""}
                  fullWidth
                  multiline
                  rows={4}
                  variant="outlined"
                  placeholder="Configuración de cookies"
                  error={!!error}
                  helperText={error?.message}
                  sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
                />
              )}
            />
          </Box>
          <Box>
            <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
              Cookies necesarias
            </Typography>
            <Controller
              name={nameConfig.requiredCookies}
              control={control}
              render={({ field, fieldState: { error } }) => (
                <TextField
                  {...field}
                  value={field.value ?? ""}
                  fullWidth
                  multiline
                  rows={3}
                  variant="outlined"
                  placeholder="Cookies necesarias"
                  error={!!error}
                  helperText={error?.message}
                  sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
                />
              )}
            />
          </Box>
          <Box>
            <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
              Cookies opcionales
            </Typography>
            <Controller
              name={nameConfig.optionalCookies}
              control={control}
              render={({ field, fieldState: { error } }) => (
                <TextField
                  {...field}
                  value={field.value ?? ""}
                  fullWidth
                  multiline
                  rows={3}
                  variant="outlined"
                  placeholder="Cookies opcionales"
                  error={!!error}
                  helperText={error?.message}
                  sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
                />
              )}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
